# Kooshi Bank of Cyprus Hackathon Demo

Standalone Angular + TypeScript homepage prototype for the Kooshi fintech hackathon. It is unofficial and does not provide banking access or collect credentials.

## Run locally

```powershell
npm install
npm start
```

Open the URL shown by Angular CLI (normally `http://localhost:4200`).

## Production build

```powershell
npm run build
npm run preview
```

The deployable static output is `dist/`.

## Kooshi widget

Set the `kooshi-widget-url` and `kooshi-tenant` meta tag content values in `index.html` (or inject them in your deployment pipeline). The app appends that external embed script only when a URL is configured. No widget source or imitation chat UI is included here; the widget remains responsible for its Online Services edge tab.

## Nginx deployment

1. In CI or on the deployment machine, provide the non-production API key as the secret environment variable `DEMO_AUTH_API_KEY`. Do not place it in an `.env` file or source file.
2. Run `npm ci`, `npm run build`, then `npm run configure:deploy -- dist/kooshi-boc-hackathon-web/browser`. The final command replaces the placeholder in the built `index.html`; it fails if the variable is missing or the placeholder was not found.
3. Copy the contents of `dist/kooshi-boc-hackathon-web/browser/` to `/var/www/kooshi-boc-hackathon-web`.
4. Use `nginx.conf.example` as a server-block starting point, update `server_name`, validate with `nginx -t`, then reload Nginx.

The demo key necessarily becomes visible to a browser that loads this static demo. Use only the restricted, non-production key and rotate it if it is exposed.

Open this folder directly in VS Code: `code C:\Kooshi.Projects\Kooshi.BoC.Hackathon.Web`.
