# SKYWALL — Counter-Drone Detection & VIP Airspace Protection

**Airspace is the new frontline.**

Detection-as-a-service platform for prisons, airports, VIP estates, stadiums, banks, and critical infrastructure.  
Detection and alerting only. Mitigation performed exclusively by authorized state agencies (KCAA / national security).

## Stack

| Layer              | Language / Tech          | Purpose                              |
|--------------------|--------------------------|--------------------------------------|
| Frontend           | Next.js / React / Tailwind | Premium public site + interactive demos |
| AI Classifier      | Python                   | Local drone classification engine    |
| Sensor Fusion      | Go                       | Concurrent RF + acoustic fusion      |
| Evidence Store     | SQL (PostgreSQL)         | Court-admissible detection log       |
| Deployment         | Vercel                   | Global edge delivery                 |

## Key Features
- Live AI classification demo
- Coverage revenue calculator
- Full compliance messaging (detection only)
- Cryptographic evidence hashing
- Ready for pilot deployment

## Quick Start
```bash
npm install
npm run build
# Deploy to Vercel
```

## Repo Structure
- `/app` — Next.js frontend
- `/backend/classifier.py` — Python classification engine
- `/examples/fusion.go` — Go sensor fusion example
- `/sql/schema.sql` — Evidence chain schema

Built for Kenya. Designed for export.
