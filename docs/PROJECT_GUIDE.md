# Project Guide (Python → JavaScript)

This app keeps logic small and separated so you can find things quickly.

## Where to start

1. `src/App.jsx` — main flow and state wiring
2. `src/hooks/useUserLocation.js` — user location handling
3. `src/hooks/usePlaces.js` — place search/filtering/sorting logic
4. `src/components/` — mostly UI rendering
5. `src/config.js` — API key + mood constants

## Mental mapping from Python projects

- `src/components/` ≈ reusable view modules
- `src/hooks/` ≈ utility/service layer for stateful logic
- `src/config.js` ≈ `settings.py`-style constants
- `main.jsx` ≈ app entry point / bootstrap file

## Bun-first workflow

- `bun run setup` to create `.env` from `.env.example`
- `bun install` to install packages
- `bun run dev` for local development
- `bun run check` for lint + build sanity check
