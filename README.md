# newicons — Free Open-Source SVG Icon Library

newicons (package name: Icon Studio Pro) is a searchable, customisable SVG icon library web app built with React and Vite. Its page metadata describes it as a free, open-source library of 1000+ icons where you can search, customise stroke, colour and size, and download icons as SVG or PNG — with no sign-up required.

## What it does

- Browse and search a large SVG icon library
- Customise icons — stroke, colour and size — before using them
- Download icons as SVG or PNG, and copy JSX code (per the site's own description in `index.html`)
- SEO and social-sharing setup in `index.html` (Open Graph / Twitter card metadata for newicons.dev)

## Tech stack

- React 19 + React DOM
- Vite 7 (with `@vitejs/plugin-react`)
- Tailwind CSS 3 + PostCSS / Autoprefixer
- Framer Motion for animation
- Vercel configuration (`vercel.json`) for deployment

## How to run

```bash
git clone https://github.com/ApnaShashank/newicons.git
cd newicons
npm install
npm run dev
```

Other scripts from `package.json`:

```bash
npm run build    # production build
npm run preview  # preview the build
```

## Project structure

- `index.html` — app entry page with SEO/social metadata
- `src/` — React application source
- `public/` — static assets
- `tailwind.config.js` / `postcss.config.js` — styling configuration
- `vite.config.js` — Vite configuration
- `vercel.json` — Vercel deployment configuration

## Author

**Shashank Gupta** — [GitHub](https://github.com/ApnaShashank) · [Portfolio](https://shashankqoder.vercel.app)
