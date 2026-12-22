# Aarav — Developer Portfolio

Static, recruiter-focused developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Motion**, and **Lucide React**.

- **Live URL:** https://aaroaarav.github.io/Portfolio/
- **Hosting:** GitHub Pages via official GitHub Actions (`.github/workflows/deploy.yml`)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173/Portfolio/` in your browser.

To test a production build locally:

```bash
npm run build
npm run preview
```

## Editing Content

All portfolio copy and structured data live under `src/data/` with JSDoc `@typedef` schemas:

- `src/data/profile.js` — name, headline, intro, focus areas, status line, contact email, social links, nav sections.
- `src/data/projects.js` — featured project cards (add a project by appending an entry to `featuredProjects`), category filters, and the compact `moreWork` list.
- `src/data/experience.js` — internship timeline (newest first).
- `src/data/about.js` — short biography and leadership roles.
- `src/data/skills.js` — grouped skill badges.
- `src/data/credentials.js` — education and certifications.

## Replacing the Resume

Replace `public/Aarav_Resume.pdf` with your updated public PDF (without a phone number or private credentials). The Hero and Resume sections automatically resolve `${import.meta.env.BASE_URL}Aarav_Resume.pdf`.

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds `dist/` with `base: '/Portfolio/'` and deploys it to GitHub Pages.

In GitHub repository settings, ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.
