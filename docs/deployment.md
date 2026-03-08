# Deployment Guide

## Local Development

1. Start MongoDB and Redis:
   ```bash
   cd infra/docker && docker-compose up -d
   ```

2. Copy env and configure:
   ```bash
   cp apps/web/.env.example apps/web/.env.local
   # Add NEXTAUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
   ```

3. Run:
   ```bash
   npm install
   npm run dev
   ```

## Production (Docker)

```bash
cd infra/docker
docker-compose -f docker-compose.prod.yml up -d
```

Ensure `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` are set.
