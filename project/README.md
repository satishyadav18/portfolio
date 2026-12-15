# Signal & Terrain

Install Node.js 18 or newer, then run `npm install` and `npm run dev`. Run `npm run build` and `npm run preview` to verify production.

Edit `src/content.js` for project and skill text; other biography is in `src/main.jsx`. Change colors in `src/style.css`. Add your LinkedIn and GitHub URLs before publishing. Place photos and project images in `public/` and reference them in the components. Replace `public/resume.pdf` to update the download.

Deploy by importing the repository into Vercel or Netlify, with `npm run build` as build command and `dist` as output directory. For GitHub Pages configure Vite's `base` to `/<repository-name>/`, adjust root-relative assets, and deploy `dist` with a Pages workflow.

Contact links open an email or phone app. Press `~` to open the mini terminal. The abstract illustration uses CSS. No form backend is included.
