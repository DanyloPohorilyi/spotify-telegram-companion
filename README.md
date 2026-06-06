# Spotify Telegram Companion

Spotify Telegram Companion is a full-stack music-tech project combining a Telegram Bot, Telegram Mini App, FastAPI backend, React frontend, PostgreSQL, and Redis.

## Sprint 0 Setup

This repository contains a production-like monorepo skeleton for the backend, frontend, and infrastructure.

### Local setup

1. Clone the repository
2. Copy the root environment example:
   ```bash
   cp .env.example .env
   ```
3. Start the stack with Docker Compose:
   ```bash
   docker compose up --build
   ```
4. Open the frontend at `http://localhost:5173`
5. Check the backend health endpoint at `http://localhost:8000/health`

### What is included

- `backend/`: FastAPI application with `/health`
- `frontend/`: React + TypeScript + Vite app
- `docker-compose.yml`: backend, frontend, PostgreSQL, Redis
- `docs/architecture.md`: architecture notes for the final system
