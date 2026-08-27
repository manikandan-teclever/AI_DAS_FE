# AI_DAS_FE

Frontend for AI DAS. React + Ant Design + JavaScript, built with Vite.

## Stack

| Concern | Technology |
| --- | --- |
| Runtime | Node.js 22 (see `.nvmrc`) |
| UI | React 19 + Ant Design 5 |
| Routing | React Router |
| HTTP | axios |
| Build/dev server | Vite |
| Lint | oxlint |

## Run locally

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173` and proxies `/api` and `/actuator` to the backend
(`AI_DAS_BE`) at `http://localhost:8080`. Copy `.env.example` to `.env` to override.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | Lint the source |

## Structure

```
src/
  api/       axios client and per-resource API functions
  layouts/   Ant Design application shell
  pages/     routed pages
```
