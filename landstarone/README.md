# Landstar One — Hook and Drop

Interactive recreation of the Hook and Drop driver flow, embedded in the Trailer Hook case study via `shot.html`.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL Vite prints (default `http://127.0.0.1:5173`).

## Build for the portfolio

```bash
npm run build
```

Serves from `/landstarone/dist/`. Case study frames use `landstarone/shot.html?shot=…`.

Shots: `list`, `type`, `new-hook`, `legal`, `review`, `success`.

## Flow

1. **Hook and Drop** — recent entries, sync/pending states, Drop Trailer
2. **New Hook** — trailer number keypad / Scan, date & time, owner or acknowledgment
3. **Review** — swipe up to confirm (auto-drops the currently hooked trailer)
4. **Success** — confirmation, then back to the list
