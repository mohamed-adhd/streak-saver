# Deploy the Streak Saver website

The public product page is in `site/`, separate from the existing FastAPI service at the repository root.

To deploy the page without changing the existing API deployment, create a **new Vercel project** from this same GitHub repository and set **Root Directory** to `site`. Vercel detects Vite from `site/package.json`; the build command is `npm run build` and the output directory is `dist`.

Keep the current backend Vercel project pointed at the repository root. That project uses `api/index.py`, `requirements.txt`, and its configured environment variables. The page itself is static and does not deploy or change the backend, cron scheduler, Redis data, or the Avalonia setup app.
