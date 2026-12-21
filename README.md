# Studio Web & AI — Freelance Portfolio

A lightweight, international-ready freelance web design portfolio offering custom websites, AI integrations for customer FAQs and repetitive workflows, and WhatsApp booking and support integrations for small businesses.

The first five portfolio concepts are built around real independent businesses in Germany — designed as the opening set of projects in a portfolio built to expand across countries and industries.

> **Disclaimer:** These five demos are standalone front-end portfolio concepts created for demonstration purposes only. They do not include live booking, messaging, or AI services, and there is no affiliation with any of the featured businesses.

## Featured Concept Projects

| Category | Business | City | Demo Path | Core Interaction |
| --- | --- | --- | --- | --- |
| Laundry Service | Express Waschcenter | Hamburg, DE | `./express-waschcenter/` | Service selector tabs, live Hamburg open/closed status (`Mo–Sa 08:00–18:00`), clipboard address copy |
| Restaurant | Gasthaus zum Rauhen Mann | Freiburg, DE | `./rauher-mann/` | Filterable regional menu excerpt cross-checked against `rauher-mann.de/speisekarte/` |
| Arthouse Cinema | Theatiner Filmtheater | Munich, DE | `./theatiner-film/` | 7-day keyboard-accessible date switcher with sample screening cards |
| Cocktail Bar | SonderBar | Dresden, DE | `./sonderbar/` | Category + flavor-profile dual filter for sample drinks menu |
| Print Shop | Copy now! | Leipzig, DE | `./copy-now/` | Validated local quote builder (`1–250` synced slider & number field) |

## Language & Theme Controls

- **DE | EN Switcher:** Defaults the portfolio homepage to English and directly opened demo pages to German unless a visitor has already saved a preference (`localStorage` key `portfolio-lang`). Updates `<html lang>`, static copy, case studies, navigation, disclosures, and dynamically rendered content while preserving business names and addresses.
- **Light / Dark Theme Toggle:** Follows the visitor's system preference initially (`prefers-color-scheme`) and remembers manual selections across all pages (`localStorage` key `portfolio-theme`).

## Configuration (Required Before Publishing)

Update [src/site-config.js](./src/site-config.js) with your real brand name and contact details:

```js
export const SITE_CONFIG = {
  brandName: 'Studio Web & AI',
  contactEmail: '', // e.g. 'hello@yourdomain.com'
  whatsappNumber: '', // e.g. '491701234567'
  bookingUrl: '', // e.g. 'https://cal.com/yourname'
  githubUrl: '',
};
```

No fake email addresses or nonfunctional contact buttons are published while those fields remain blank.

## Local Setup, Build & Preview

```bash
npm install
npm run dev
```

Build and preview static output:

```bash
npm run build
npm run preview
```

All output is written to `./dist` with `base: './'` so every route and asset works under GitHub Pages project subpaths (`https://<username>.github.io/<repo>/`).

## Deploying to GitHub Pages

1. Push this repository to GitHub with `main` as your default branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` runs `.github/workflows/deploy.yml`, builds `./dist`, and deploys the site.

## Credits & Verification

- Source links, verified facts, sample-data disclosures, and image licenses are listed in [CREDITS.md](./CREDITS.md).
- Case studies are embedded on the portfolio homepage (`index.html#case-studies`).
- Refreshed desktop and mobile screenshots live in `public/screenshots/`.
