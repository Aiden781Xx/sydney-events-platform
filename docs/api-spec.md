# API Specification

## Public API

### GET /api/events

List events with optional filters.

**Query params:**
- `source` - Filter by source: eventbrite | humanitix | timeout | facebook
- `dateFrom` - ISO date
- `dateTo` - ISO date
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 24, max: 100)

**Response:**
```json
{
  "events": [...],
  "total": 100,
  "page": 1,
  "limit": 24
}
```

### POST /api/tickets

Submit a ticket request.

**Body:**
```json
{
  "eventId": "string",
  "email": "string",
  "name": "string",
  "message": "string (optional)"
}
```

## Dashboard API (authenticated)

### GET /api/dashboard/events

List all events for admin. Requires NextAuth session.
