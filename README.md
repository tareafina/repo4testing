# repo4testing

A sample Node.js/Express application for testing DevOps pipeline integration.

## Features

- **REST API** with four endpoints (`/`, `/health`, `/echo`, `/greet/:name`)
- **Unit tests** using Jest + Supertest
- **Docker** support with a production-ready Dockerfile
- **GitHub Actions CI/CD pipeline** that runs tests and builds/smoke-tests the Docker image on every push and pull request

## Endpoints

| Method | Path           | Description                         |
|--------|----------------|-------------------------------------|
| GET    | `/`            | Returns a Hello World JSON response |
| GET    | `/health`      | Returns server health and uptime    |
| POST   | `/echo`        | Echoes back the JSON request body   |
| GET    | `/greet/:name` | Returns a personalised greeting     |

## Getting Started

### Prerequisites

- Node.js 20+
- npm 9+
- Docker (optional)

### Install dependencies

```bash
npm install
```

### Run the server

```bash
npm start
```

The server listens on port `3000` by default. Set the `PORT` environment variable to override.

### Run tests

```bash
npm test
```

### Build & run with Docker

```bash
docker build -t repo4testing .
docker run -p 3000:3000 repo4testing
```

## CI/CD Pipeline

The GitHub Actions workflow (`.github/workflows/ci.yml`) triggers on every push and pull request to `main`/`master` and:

1. **Lint & Test** – installs dependencies and runs the Jest test suite.
2. **Build Docker Image** – builds the Docker image and runs a smoke test against the `/health` endpoint.
