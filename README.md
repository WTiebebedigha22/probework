# Probe Work Resources

Corporate website for Probe Work Resources, presenting its industrial inspection, non-destructive testing, safety and engineering capabilities.

## Technology

- React 19 and React Router
- Vite 7
- ESLint 9
- Component-level CSS

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Local development

```bash
npm ci
npm run dev
```

## Quality checks

```bash
npm run lint
npm run build
npm run preview
```

## SEO and deployment

The production domain is `https://probework.com` (preserved in the repository's GitHub Pages `CNAME` file). The site includes route-aware titles, descriptions, canonical URLs, Open Graph and Twitter metadata, plus crawler-facing sitemap and robots files in `public/`.

Deploy the generated `dist/` directory using the configured hosting workflow. Keep the custom domain and DNS configuration aligned with the deployment provider.

## Project structure

- `src/pages/` — Home, About, Safety, Services and Contact pages
- `src/components/` — shared navigation, footer and reusable UI
- `src/seo/` — route-level search and social metadata
- `public/` — static assets and crawler-facing files

## Contribution guidelines

Keep page-specific content in its page module, reuse shared components, avoid duplicate global styles, and run lint/build checks before submitting changes.
