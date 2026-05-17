// server.js - Blog API with MongoDB
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/blogdb';

// Middleware to parse JSON
app.use(express.json());

// MongoDB Schema
const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, default: 'Rudresh' },
    createdAt: { type: Date, default: Date.now }
});

const Post = mongoose.model('Post', postSchema);

// ===== ROUTES =====

// Health check
app.get('/', (req, res) => {
    res.json({ 
        message: 'Blog API is running!',
        status: 'healthy',
        timestamp: new Date()
    });
});

// GET all posts
app.get('/posts', async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.json({ count: posts.length, posts });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET single post
app.get('/posts/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        res.json(post);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// CREATE new post
app.post('/posts', async (req, res) => {
    try {
        const post = new Post(req.body);
        await post.save();
        res.status(201).json({ message: 'Post created', post });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE post
app.delete('/posts/:id', async (req, res) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        res.json({ message: 'Post deleted', post });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Connect to MongoDB and start server
mongoose.connect(MONGO_URL)
    .then(() => {
        console.log('✅ MongoDB connected');
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('❌ MongoDB connection error:', err);
        process.exit(1);
    });


