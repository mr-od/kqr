# KuytQR Demo

KuytQR is a demo multi-merchant payment dashboard. It showcases merchant onboarding, QR generation, and simple analytics in a single-page React app styled with Tailwind CSS.

## What it does
- Auth shell: demo login (no real auth) drops you into the dashboard.
- Dashboard: today’s snapshot cards (merchants, consumers, transactions, revenue) and recent activity feed.
- Merchants: searchable cards with bank + account details, quick actions, and “Generate QR” to render a mock QR on canvas for the selected merchant.
- Add Merchant modal: capture business name, bank selection, account number/name (demo-only, not persisted).
- Transactions: table with reference, merchant, amount (₦, locale formatted), status badges, and a view action stub.
- Consumers & Settings: placeholder sections to illustrate future expansion.
- Responsive shell: collapsible sidebar on mobile; sticky header with localized date.

## Stack
- React + Vite
- Tailwind CSS
- lucide-react icons
- Nginx (for containerized static serving)

## Getting started
```bash
npm install
npm run dev
```
Open the printed URL (default http://localhost:5173).

### Production build
```bash
npm run build
npm run preview   # optional local preview of the built assets
```

## Docker / Compose
Build and serve via Nginx:
```bash
docker compose up --build
```
Visit http://localhost:8080 (mapped to container port 80).

## Notes
- All data is in-memory demo data; no backend or persistence.
- QR images are mock canvases (randomized modules) to illustrate the flow. Replace with a real QR generator for production use.***
