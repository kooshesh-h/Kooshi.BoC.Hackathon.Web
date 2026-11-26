# Kooshi Bank of Cyprus Hackathon Demo

Standalone React + TypeScript + Vite homepage prototype for the Kooshi fintech hackathon. It is unofficial and does not provide banking access or collect credentials.

## Run locally

```powershell
npm install
npm run dev
```

Open the URL shown by Vite (normally `http://localhost:5173`).

## Production build

```powershell
npm run build
npm run preview
```

The deployable static output is `dist/`.

## Kooshi widget

Copy `.env.example` to `.env` and set `VITE_KOOSHI_WIDGET_URL` and `VITE_KOOSHI_TENANT`. The app appends that external embed script only when a URL is configured. No widget source or imitation chat UI is included here; the widget remains responsible for its Online Services edge tab.

## Nginx deployment

1. Run `npm ci` (or `npm install`) and `npm run build` on your deployment machine/CI.
2. Copy the contents of `dist/` to `/var/www/kooshi-boc-hackathon-web`.
3. Use `nginx.conf.example` as a server-block starting point, update `server_name`, validate with `nginx -t`, then reload Nginx.

Open this folder directly in VS Code: `code C:\Kooshi.Projects\Kooshi.BoC.Hackathon.Web`.
