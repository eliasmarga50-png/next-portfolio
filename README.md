# Elias Marga Portfolio

A Next.js migration of Elias Marga's existing React portfolio. The application preserves the original single-page layout, dark and lime visual palette, content, project cards, mobile navigation, profile photo, and CV download.

## Technology stack

- Next.js 16 App Router
- React 19
- JavaScript and JSX
- CSS
- npm
- Static HTML export for manual hosting

## Application structure

```text
app/
  globals.css       Original global, component, and section styles
  layout.jsx        Root layout and page metadata
  page.jsx          Single portfolio page
src/
  components/       Navigation, links, footer, project cards, and skill cards
  data/             Personal information, projects, and skill groups
  sections/         Hero, About, Skills, Projects, Building, Planned, and Contact
  styles/           Original source stylesheets retained for reference
public/
  documents/        Elias-Marga-CV.pdf
  images/           profile1.jpg
next.config.mjs     App Router static export and repository base path
```

The page and its content sections render as Server Components. Navigation is a Client Component because it tracks the mobile menu and active section in the browser.

## Install and run

From the project folder in PowerShell:

```powershell
npm install
npm run dev
```

Open the local URL printed by Next.js, normally `http://localhost:3000/`.

## Production build and static export

```powershell
npm run build
```

Next.js writes the static site to `out/`. The project uses `output: 'export'` and `trailingSlash: true` in `next.config.mjs`.

## Update portfolio information

- Edit `src/data/personalInfo.js` to update the name, role, introduction, About text, email, social links, profile image path, or CV path.
- Edit `src/data/skills.js` to update skill groups.
- Edit `src/data/projects.js` to update project descriptions, technologies, repository links, or status. Keep projects in the correct `completedProjects`, `buildingProjects`, and `plannedProjects` arrays.
- Replace `public/images/profile1.jpg` or `public/documents/Elias-Marga-CV.pdf` to update the photo or CV while keeping the same filenames.

## Manual GitHub Pages deployment

Deployment is not configured or performed by this project. The configured repository base path is `/next-portfolio`, matching the local Git remote repository name. If the final hosting URL uses a different path or a custom root domain, update `basePath` in `next.config.mjs` and the profile and CV paths in `src/data/personalInfo.js`, then build again.

To publish manually from a repository branch and its `/docs` folder:

1. Run `npm run build`.
2. Copy the contents of `out/` into the repository's root `docs/` directory.
3. Commit and push those files yourself.
4. Configure GitHub Pages to publish from the appropriate branch and `/docs` folder.
5. Check the published page, profile image, and CV download.

Keep the configured `basePath` aligned with the actual hosting URL.
