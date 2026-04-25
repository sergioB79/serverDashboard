# Home Command Center Wallpaper Dashboard

LAN-hosted live wallpaper dashboard for a Windows display machine and Linux server brain.

## Stack
- Backend: Fastify + SQLite + SSE + node-cron + systeminformation
- Frontend: React + Vite + Tailwind + Framer Motion + Recharts + Lucide

## Run
```bash
npm install
npm run dev
```

- Backend: `http://<server-ip>:3000`
- Frontend dev: `http://<server-ip>:5173`

For wallpaper mode, point Lively Wallpaper / Wallpaper Engine to `http://<server-ip>:3000` when serving frontend statically via reverse proxy, or use dev URL while iterating.

## API
- `GET /api/snapshot`
- `GET /api/markets`
- `GET /api/news`
- `GET /api/weather`
- `GET /api/facts`
- `GET /api/system`
- `GET /api/docker`
- `GET /api/calendar`
- `GET /events` (SSE)
- `GET /health`

## Notes
- Forex data uses Frankfurter and crypto uses CoinGecko when reachable; news uses NewsAPI if `NEWSAPI_KEY` is set, otherwise sample headlines are generated as fallback.
