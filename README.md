# Portfolio — Md Ashik Uz Zaman

Academic & engineering portfolio: research projects, IEEE & ACM publications, certifications, and software systems.

Live at **https://ashikonik.github.io**.

## Run Locally

```bash
npm install
npm run dev
# → http://localhost:5173
```

## Build & Verify

```bash
npm run build
npm run preview -- --port 4173
node .puku-cli/screenshot.mjs http://localhost:4173 verify
```

## Deploy

Hosted on **GitHub Pages** at `https://ashikonik.github.io`.

Deploy is automatic via GitHub Actions — every `git push` to `main` builds and deploys.

## Structure

```
├── src/
│   ├── pages/       Home, Projects, ProjectDetail, Publications, Resume, Contact, NotFound
│   ├── components/  Footer, Layout, Loading, Nav, ProjectCard, PubRow, Reveal, useDocumentTitle, useFadeIn
│   ├── data.js      All portfolio content (profile, projects, publications, certifications, experience, education, skills)
│   ├── index.css    Design tokens, layout, responsive styles
│   └── App.jsx      Routes, safe SPA redirect handler, lazy-loaded pages
├── public/          Profile photo, resume PDF, robots.txt, sitemap.xml, 404.html for SPA routing
├── index.html       Metadata, Open Graph tags, JSON-LD Person schema
└── vite.config.js
```

## Edit Content

All portfolio content lives in `src/data.js`. Edit profile details, projects, publications, certifications, experience, education, skills, and activities there.
