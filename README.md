## Frontend (Vite + React)

This folder contains the Vite/React dashboard UI for the Sales ETL project.

### How it works (high level)

- The Flask backend exposes APIs under `/api/...`
- The frontend calls those APIs to:
  - trigger ETL (`POST /api/etl/run`)
  - fetch KPI cards (`GET /api/kpis/summary`)
  - fetch a revenue time series (`GET /api/kpis/monthly-revenue`)
  - train a model and get a prediction (`POST /api/forecast/train`, `GET /api/forecast/next`)

During development, `vite.config.js` proxies `/api/*` to the Flask server running on port `5000`.

When you open the app, you’ll see the **login screen first**. After signing in, the dashboard loads.

### Folder structure

- `src/api/`
  - Small wrappers around `fetch()` for each backend feature.
  - Keeps network code out of UI components.
- `src/components/`
  - Reusable UI building blocks (KPI card, charts, button, navbar).
- `src/pages/`
  - Page-level components that orchestrate data + compose UI.
  - `Dashboard.jsx` is the main page.
- `src/App.jsx`
  - Root layout (Navbar + Dashboard).
- `src/main.jsx`
  - React entrypoint (mounts the app into `index.html`).
- `src/styles.css`
  - Global styling and your palette tokens.

### Run (dev)

```powershell
cd frontend
npm install
npm run dev
```

Open: `http://127.0.0.1:5173`
