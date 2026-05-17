# Dockerized Blog API — Production-Ready DevOps Project

> Multi-container REST API built with Node.js, MongoDB, and Nginx — fully containerized using Docker and orchestrated with Docker Compose. Demonstrates production-grade DevOps practices including multi-stage builds, reverse proxy, persistent storage, and security best practices.

---

## Architecture
┌──────────────────────────────────────────────────────┐
│                  Docker Network                       │
│                                                       │
│   ┌─────────┐    ┌──────────┐    ┌──────────┐       │
│   │  Nginx  │───▶│ Node.js  │───▶│ MongoDB  │       │
│   │ (Port   │    │   API    │    │  (Port   │       │
│   │  80)    │    │ (Port    │    │  27017)  │       │
│   └─────────┘    │  3000)   │    └──────────┘       │
│        ▲         └──────────┘          │            │
│        │                                │            │
│        │              ┌────────────────▼────┐       │
└────────┼──────────────│  Persistent Volume   │      │
│              │    (mongo-data)      │      │
│              └─────────────────────┘       │
│
▼
Client/Browser

## Tech Stack

| Component | Technology |
|-----------|-----------|
| **Containerization** | Docker, Docker Compose |
| **Reverse Proxy** | Nginx (Alpine) |
| **Backend** | Node.js 20, Express.js |
| **Database** | MongoDB 6 |
| **ODM** | Mongoose |

## DevOps Features

- **Multi-stage Docker build** — Optimized image size (~150MB final)
- **Non-root container user** — Security hardening
- **Healthchecks** — Container-level health monitoring
- **Reverse proxy** — Nginx routes traffic to API
- **Persistent volumes** — MongoDB data survives container restarts
- **Custom Docker network** — Isolated service communication
- **Service dependencies** — `depends_on` with health conditions
- **`.dockerignore`** — Smaller build context and security
- **Restart policies** — `unless-stopped` for resilience

## Project Structure
docker-blog-api/
├── Dockerfile              # Multi-stage build (Node.js)
├── docker-compose.yml      # 3-service orchestration
├── .dockerignore           # Build context exclusions
├── nginx/
│   └── nginx.conf          # Reverse proxy config
├── server.js               # Express API
├── package.json
└── README.md

## Prerequisites

- Docker Desktop installed
- Docker Compose v2+

## How to Run

```bash
# Clone the repository
git clone https://github.com/RudreshShrirao/docker-blog-api.git
cd docker-blog-api

# Start all services
docker compose up --build

# In a separate terminal, test the API
curl http://localhost/health
```

The API will be available at:
- **API (via Nginx):** `http://localhost`
- **API (direct):** `http://localhost:3000`
- **MongoDB:** `localhost:27017`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/posts` | Get all posts |
| GET | `/posts/:id` | Get single post |
| POST | `/posts` | Create new post |
| DELETE | `/posts/:id` | Delete post |

## Example Usage

```bash
# Create a post
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"Hello DevOps","content":"My first containerized API!"}'

# Get all posts
curl http://localhost:3000/posts

# Delete a post
curl -X DELETE http://localhost:3000/posts/<post-id>
```

## Stopping the Application

```bash
# Stop containers (keep data)
docker compose down

# Stop and remove volumes (DATA LOSS)
docker compose down -v
```

## Production Considerations

This project demonstrates patterns that scale to production:

1. **Environment variables** — All sensitive config externalized
2. **Service isolation** — Each component in its own container
3. **Network segmentation** — Custom bridge network
4. **Image optimization** — Alpine + multi-stage builds
5. **Security** — Non-root user, no secrets in code
6. **Persistence** — Named volumes for stateful data
7. **Reverse proxy** — Industry-standard Nginx setup

## What I Learned

- Docker fundamentals — images, containers, layers
- Multi-stage build optimization (reduced image size by 5x)
- Docker Compose for multi-container orchestration
- Container networking and service discovery
- Persistent storage with named volumes
- Reverse proxy configuration with Nginx
- Production-grade Dockerfile patterns

## Future Enhancements

- [ ] CI/CD pipeline with GitHub Actions
- [ ] Deploy to AWS EC2 with Terraform
- [ ] Add Redis caching layer
- [ ] Implement automated testing
- [ ] Add Prometheus + Grafana monitoring
- [ ] Migrate to Kubernetes for orchestration

## Author

