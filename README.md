# Rajiya Bano - Portfolio

A single-page portfolio for Rajiya Bano, a .NET Developer with 3 years of
experience building web and desktop applications with C#, ASP.NET Core,
PostgreSQL and React.

## Stack

- React 19 + Vite 8
- lucide-react icons
- Plain CSS with a dark default theme and a light theme toggle

## Run locally

```bash
npm install
npm run dev
```

On Windows PowerShell, if `npm` is blocked by the execution policy, use
`npm.cmd` instead.

## Build and preview

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Editing content

- `src/data/profile.js` - name, contact details, social links, about text,
  experience and education
- `src/data/projects.js` - project cards and technology tags
- `src/data/skills.js` - skill groups
- `src/data/learning.js` - "Currently learning" cards and the last-updated date
- `src/data/navigation.js` - navigation labels and section ids
- `public/Rajiya-Bano-Resume.pdf` - downloadable CV
- `public/profile.jpg` - portrait used in the hero

## Updating the CV or photo

Both files are served from `public/`, so they are copied into `dist/` during
the build and do not depend on any local path.

1. Replace `public/Rajiya-Bano-Resume.pdf` or `public/profile.jpg`.
2. If you rename a file, update `resumeFile` or `photoFile` near the top of
   `src/data/profile.js`.
3. If you keep the same filename, change `assetVersion` in the same place
   (for example from `'3'` to `'4'`). This changes the URL and forces browsers
   to download the new file instead of using a cached copy.
4. For a new CV, optionally run:

   ```bash
   npm run cv:fix
   ```

   This sets the PDF title and author to `Rajiya Bano` (Word exports often
   keep the template author's name). It needs Python and pypdf
   (`python -m pip install pypdf`). If the CV has a different filename, run
   `npm run cv:fix -- public/YourFile.pdf`.
5. Run `npm run build` and deploy `dist/`.

The downloaded CV keeps the filename `Rajiya-Bano-Resume.pdf` even if the
source file is renamed.

## Deployed assets

`public/profile.jpg` and `public/Rajiya-Bano-Resume.pdf` are copied to
`dist/` during the build. The project cover images stay in
`public/images/`.

`src/data/assets.js` builds public-asset URLs from `import.meta.env.BASE_URL`.
If you deploy under a subpath, set `base` in `vite.config.js` and those URLs
follow it automatically.

The original `ProfilePhoto.jpeg` at the project root is a source copy and is
not used by the site.

## Notes

- The dark theme is the default; the toggle choice is saved in localStorage.
- There is no contact form. Contact uses email, phone and social links.
- The CV PDF is served as provided, so it still contains the personal details
  that are intentionally left off the website itself.
- The four projects are internal enterprise products. Their cards link to a
  walkthrough request email instead of fake source or demo links.
- The build is fully static. If you deploy it under a subpath (for example a
  GitHub Pages project site), set the `base` option in `vite.config.js`.
