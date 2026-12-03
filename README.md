# Lex & Marx Case Desk: Frontend (React + Vite)

Connected to the FastAPI backend in `../lex-marx-backend`. There is no mock data left: every page reads and writes through the API.

```bash
cp .env.example .env     # VITE_API_URL=http://localhost:8000/api
npm install
npm run dev              # http://localhost:5173
npm run build
npm test                 # integration tests: needs the backend running with seeded data
```

Start the backend first (see its README), then sign in with a seed account.

## Structure
- `src/services`   one API module per backend module; `api.js` adds the JWT, builds queries, parses errors
- `src/context`    Auth (login, logout, permissions), Counts (sidebar badge), Toast
- `src/hooks`      `useFetch` (loading, error, reload, stale-response guard), `useDebounce`
- `src/routes`     `ProtectedRoute` (staff routes, redirects clients to `/portal`) and `PortalRoute` (client routes at `/portal`, redirects staff to `/`)
- `src/layouts`    `AppLayout` (staff shell) and `PortalLayout` (client portal shell)
- `src/components` reusable UI: `common`, `layout`, `cases`, `dashboard`, `hearings`, `documents`
- `src/pages`      Login, Overview, Case register, Case detail, Clients (with portal invite), Tasks, Hearing diary, Court notices, High Court watch, Court monitoring, Court intelligence, Connections, Account access (with password change), and Client portal (`PortalInvite`, `PortalCases`, `PortalCaseDetail`, `PortalPassword`)
- `src/data/masters.js` dropdown lists (courts, case types, stages)
- `src/tests`      Vitest + Testing Library tests that drive the real app against the real API

Buttons are hidden when the signed-in role lacks the permission; the backend enforces the same rules.
