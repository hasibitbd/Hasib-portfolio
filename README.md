# Md Hasibul Islam — Cybersecurity & SOC Portfolio

Personal portfolio website for **Md Hasibul Islam** (`SOC Analyst | Network & Information Security Engineer`), built with **React 18**, **TypeScript**, and **Vite 6**, auto-deployed via Vercel.

**Live Site:** [https://hasib-portfolio-umber.vercel.app/](https://hasib-portfolio-umber.vercel.app/)

## Highlights

- **Dark / Light Theme:** SOC-inspired dark default with persistent light-mode toggle.
- **Featured M.Sc. Capstone Showcase:** Interactive telemetry dashboard (SVG severity donut chart, 5 Elastic SIEM detection rules), zoomable architecture diagram, and attack-vs-defense lab table.
- **Interactive Project & Article Modals:** Accessible dialogs (`Escape` to close, focus/aria-labeled) covering enterprise SOC, firewall, migration, and retail infrastructure projects.
- **Motion System:** GPU-accelerated scroll-progress bar, `IntersectionObserver` section reveals, animated rule bars, tab cross-fades, and `prefers-reduced-motion` support.
- **Up-to-Date CV Download:** Serves the refreshed 2-page A4 CV PDF from `/Md_Hasibul_Islam_CV.pdf`.

## Local Development

```bash
npm ci
npm run dev
```

Build for production:

```bash
npm run build
```

## Contact Form Configuration (Web3Forms)

The contact form submits via **Web3Forms** and reads its key strictly from an environment variable (no key is hardcoded in source code):

1. Copy `.env.example` to `.env` for local testing:
   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
   ```
2. On **Vercel**, add `VITE_WEB3FORMS_ACCESS_KEY` under **Project Settings → Environment Variables** and redeploy.
3. Because older git history previously contained an access key, consider rotating the key in the [Web3Forms Dashboard](https://web3forms.com/dashboard).
