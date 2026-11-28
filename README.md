# Meas Diyamong — Web Developer Portfolio

A responsive React + Vite portfolio focused on web development, backend APIs, and full-stack projects. It keeps the warm editorial visual style of the UX/UI portfolio while presenting project architecture, technologies, and source repositories.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

Use the project directory as the Vercel root, with `npm run build` as the build command and `dist` as the output directory. `vercel.json` rewrites the `/about` and `/projects/:slug` routes to `index.html` so direct visits and refreshes work with the client-side router.

## Portfolio content

Profile details, project descriptions, architecture, technologies, skills, experience and education live in `src/data/portfolio.js`. Project previews are built in `src/ProjectPreview.jsx` and styled in `src/styles.css`.

PHP is listed with backend skills without a learning label. MySQL and Oracle Database are marked as currently learning. Node.js is listed with backend skills, and Angular with web development.

Project cards use representative Unsplash photos rather than screenshots of the applications. These are labeled as illustrative imagery; replace them with genuine project screenshots when available.

Verify contact details and all project claims before publishing.

## Stack

- React 19
- Vite 6
- Framer Motion
- Lucide React
- Custom CSS (chosen over Tailwind for precise editorial art direction)

The page uses Google Fonts, so typography falls back to system fonts if the font service is unavailable.
