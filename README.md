# Petabhuk Static Website (`petabhuk.com`)

A standalone, zero-build static product and services website for **Petabhuk** — custom QR ordering and hospitality operations software.

## Files
- `index.html` — Responsive landing page showcasing Petabhuk services, supported industries, interactive platform preview, customization scope, and custom software order configurator.
- `styles.css` — Responsive dark-and-gold hospitality SaaS design system across mobile, tablet, and desktop.
- `script.js` — Mobile drawer toggle, interactive mockup & platform tabs, and live WhatsApp order-brief generator (`+91 79751 55594`).
- `favicon.svg` — Vector QR brand icon.

## Local Preview
From inside the repository root:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Deployment (`petabhuk.com`)
Because this site is 100% static HTML/CSS/JS, connect the repository directly to:
- **Cloudflare Pages** (Build output directory: `.`, Build command: none)
- **Vercel** (Framework Preset: `Other`, Root Directory: `.`)
- **Netlify** / **GitHub Pages** / any static web hosting

Dedicated client deployments (e.g., `yourbrand.petabhuk.com`) continue to run independently via your main application.
