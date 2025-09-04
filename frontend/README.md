## Frontend (React + Vite + MUI)

### Prerequisites
- Node.js 18+
- npm 9+

### Setup
- Install deps: `npm install`

### Scripts
- Dev: `npm run dev` → http://localhost:5173
- Build: `npm run build`
- Preview: `npm run preview` → http://localhost:4173

### Structure
- `index.html` — HTML entry
- `src/main.tsx` — App bootstrap
- `src/App.tsx` — Example MUI layout
- `vite.config.ts`, `tsconfig*.json` — Tooling config

### Environment
- Use `.env` files as needed; Vite vars must start with `VITE_` (e.g., `VITE_API_URL`)
- Backend integration/proxy will be added in later tasks

### Troubleshooting
- Port in use: set a custom port with `vite --port 5174` or adjust dev script