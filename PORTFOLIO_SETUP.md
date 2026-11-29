# Ayush Tripathi Portfolio

A responsive React + Vite portfolio with Tailwind CSS, Framer Motion, time-aware hero colors, mountain parallax, light/dark themes, rainy-night mode, gallery lightbox, and ambient rain.

## Local setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The deployable static site is generated in `dist/`.

## Customize content

- Edit project cards in `src/data/projects.js`.
- Edit grouped skills in `src/data/skills.js`.
- Replace the gallery URLs and alt text in `src/App.jsx`.
- Replace `public/Ayush-Tripathi-Resume.pdf` with your real resume PDF.
- Replace the preview image, description, and title in `index.html`.
- Update social and email links in `src/App.jsx`.
- Replace `public/audio/calming-rain.mp3` with another licensed rain track if desired. The supplied track starts only after the visitor explicitly enables it.
- Connect the contact form submit handler in `src/App.jsx` to EmailJS or Formspree.

## Deploy to Vercel

1. Push the project to GitHub.
2. Import the repository at `https://vercel.com/new`.
3. Keep the framework preset as **Vite**.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. Deploy. Vercel will provide a HTTPS URL and automatic updates for future pushes.

## Deploy to GitHub Pages

1. Add the repository name to Vite's base setting in `vite.config.js`, for example:

```js
export default defineConfig({
  base: '/your-repository-name/',
  plugins: [react(), tailwindcss()],
})
```

2. Push the project to the `main` branch.
3. In GitHub repository settings, open **Pages**.
4. Choose **GitHub Actions** as the source.
5. Create a workflow that runs `npm ci`, `npm run build`, and deploys the `dist` folder.

For a repository hosted at `https://username.github.io/repository-name/`, the `base` value above is required.
