# Kaustubh Aware — Portfolio

A responsive editorial portfolio built with React, Vite, Tailwind CSS 4, Framer Motion, GSAP, Lenis and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production bundle with `npm run build`, and preview it with `npm run preview`.

## Personal details to configure

- Replace `public/images/portrait.png` with your portrait. Keep the same path; the image remains uncropped and drives the reversible dust effect.
- `VITE_CONTACT_EMAIL` is configured in the ignored local `.env` file as `kaustubhaware9@gmail.com`. Configure the same public address in the deployment environment. The Contact section uses a direct `mailto:` link to open the visitor's email application.
- The resume view and download actions use `public/documents/resume.pdf`; keep the supplied PDF at this exact path so Vite copies it to `/documents/resume.pdf` in production.
- Project cover images are stored under `public/images/projects/`. TravelGenie, HealthFreak, Mockex, and DoodleMath use project cover assets.
- The TravelGenie, HealthFreak, Mockex, and DoodleMath GitHub links are configured in `src/App.jsx`. No Live Demo link is configured for Mockex.
- Certification names and dates, education, skills, and project descriptions are maintained in `src/App.jsx` from the supplied resume information. No issuing organizations or publication URL are inferred.

## Main content

Sections and editable portfolio content live in `src/App.jsx`; visual styling lives in `src/index.css`. The Vite and Tailwind 4 integration is configured in `vite.config.js`.

## Notes

Cormorant Garamond and DM Sans are loaded from Google Fonts. Without network access the page falls back to Georgia and system sans-serif. No project repository URLs, demos, certificates, or unverified milestone dates are invented.

## Deploy to Vercel

Import the project root and use the Vite preset, `npm run build` as the build command, and `dist` as the output directory. Configure `VITE_CONTACT_EMAIL` in the Vercel project settings. There is no `vercel.json` because this single-page portfolio has no client-side routes that need rewrites. Add the production domain in Vercel before configuring canonical or sitemap URLs.

## DoodleMath screenshots

The genuine DoodleMath landing-page capture is `public/images/projects/doodlemath/cover.png`, with responsive WebP variants beside it. The project card and current single-image detail view use this cover. Additional workspace and results captures can be stored in this directory if the detail view is extended to display a gallery.
