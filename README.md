# Website Analytics Service

## Architecture

- **Ingestion API:** Fast POST /event → pushes to Redis queue
- **Processor:** Background worker → saves events to DB
- **Reporting API:** GET /stats → aggregated stats

## Tech Stack

- Node.js + Express
- Redis + BullMQ (queue)
- SQLite (via Prisma ORM)

## Database Schema

- Table: `Event`  
  Columns: `id`, `site_id`, `event_type`, `path`, `user_id`, `timestamp`

## Setup Instructions

1. Install Node.js and Redis
2. Clone repo and run:
   ```bash
   npm install
   Create .env from .env.example
   ```

Generate Prisma client:

bash
Copy code
npx prisma generate
npx prisma migrate dev --name init
Start services:

bash
Copy code
npm run start:ingestion
npm run start:processor
npm run start:reporting
API Usage
POST /event

bash
Copy code
curl -X POST http://localhost:3000/event \
-H "Content-Type: application/json" \
-d '{"site_id":"site-abc-123","event_type":"page_view","path":"/pricing","user_id":"user-xyz-789","timestamp":"2025-11-12T19:30:01Z"}'
GET /stats

bash
Copy code
curl "http://localhost:3001/stats?site_id=site-abc-123&date=2025-11-12"
yaml
Copy code

---

✅ **This project is fully functional.**

- Ingestion is **fast** via Redis queue.
- Processor saves events asynchronously.
- Reporting aggregates stats for quick insights.
