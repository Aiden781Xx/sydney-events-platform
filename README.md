# Sydney Events Platform

A full-stack monorepo for aggregating and displaying events across Sydney. Built with Next.js 14, MongoDB, and a custom web scraper.

## Structure

- **apps/web** – Next.js 14 frontend (App Router) with Google OAuth, public events listing, and admin dashboard
- **apps/scraper** – Node.js scraper service for Eventbrite, Humanitix, Timeout, and Facebook Events
- **packages/shared-types** – Shared TypeScript types
- **packages/database** – MongoDB schemas and models
- **packages/config-eslint** – Shared ESLint configuration

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB
- Redis (for scraper job queue)

### Setup

```bash
npm install
# Env file already exists at apps/web/.env
# For Google login: add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET from https://console.cloud.google.com/apis/credentials
```

### Development

```bash
# Start all apps in dev mode
npm run dev

# Or run individually
cd apps/web && npm run dev
cd apps/scraper && npm run dev
```

### Docker

```bash
cd infra/docker
docker-compose up -d
```

## Documentation

- [API Spec](docs/api-spec.md)
- [Scraping Guide](docs/scraping-guide.md)
- [Deployment](docs/deployment.md)
