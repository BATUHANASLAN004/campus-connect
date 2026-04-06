# CampusConnect Microservices System

CampusConnect is a production-ready, polyglot microservice architecture designed for university event management and analytics. It features a primary **NestJS API** for core business logic and a **Go API** for high-performance data analysis and event tracking.

## 🚀 Architecture Overview

- **NestJS Service (TypeScript)**:
  - Role: Primary backend handling Users, Authentication (JWT), and Event management.
  - Features: REST API, GraphQL for participation tracking, Prisma ORM, and Webhooks.
- **Go Service (Golang)**:
  - Role: Analytical service tracking event statistics and popular trends.
  - Features: Gin web framework, GORM for database access, and secure Webhook receivers.
- **Infrastructure**:
  - Database: Shared PostgreSQL 15.
  - Containerization: Fully dockerized environment with Docker Compose.

## 🛠️ Tech Stack

- **Backend**: NestJS, Golang (Gin)
- **Database**: PostgreSQL
- **ORM/Query Builder**: Prisma (Node), GORM (Go)
- **Real-time/Inter-service**: Webhooks (with HMAC signatures)
- **API Spec**: Swagger/OpenAPI, GraphQL (Apollo)
- **DevOps**: Docker, Docker Compose

## 🛤️ Getting Started

### Prerequisites

- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/)

### Installation & Deployment

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/campus-connect.git
   cd campus-connect
   ```

2. **Configure Environment**:
   Copy the example environment file and adjust if necessary:
   ```bash
   cp .env.example .env
   ```

3. **Deploy with Docker Compose**:
   ```bash
   docker-compose up --build
   ```

## 📖 API Documentation

### NestJS API (Port 3000)
- **Swagger Documentation**: `http://localhost:3000/api/docs`
- **GraphQL Playground**: `http://localhost:3000/graphql`
- **Endpoints**:
  - `POST /api/v1/auth/register` - User registration
  - `POST /api/v1/auth/login` - JWT Login
  - `GET /api/v1/events` - List & Filter events
  - `POST /api/v1/events/:id/join` - Join an event

### Go Analytical API (Port 8080)
- **Analytical Stats**:
  - `GET /api/v1/analytics/events` - Global event stats (by city/category)
  - `GET /api/v1/analytics/participations` - Participation trends
- **Health Check**: `GET /health`

## 🔒 Security

- **JWT Authentication**: Secure user sessions across the primary API.
- **Webhook HMAC Signatures**: All communication from NestJS to Go is signed using a shared secret to prevent spoofing.
- **Validation**: Strict DTO validation using `class-validator` in NestJS.

## 🤝 Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License.
