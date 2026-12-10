# Ved Vrutt — Robotics & Automation Engineer

A responsive React, TypeScript, and Vite portfolio. The app is separate from
the DESK BUDDY Python project at the workspace root.

## Run locally

Install a current Node.js LTS release, then from this directory run:

```powershell
npm install
npm run dev
```

Vite prints the local URL when the development server starts. To create and
preview a production build:

```powershell
npm run build
npm run preview
```

## Content integrity

- Generated runnable starter projects for the five curated studies and the
  current public GitHub repositories are in
  [`project-source/`](project-source/README.md). Each folder documents its
  assumptions; these starters are new examples, not claimed original project
  source.
- Portfolio details in `src/data/portfolio.ts` are limited to the information
  supplied for this site.
- The code lab and project detail views include illustrative snippets matched
  to the five described projects. They are examples, not original project
  source.
- Remote engineering photos are stock imagery, not photos of Ved's completed
  projects. Replace the image URLs and alt text with original project assets
  when they are available.
- The resume download is served from `public/resume.pdf`.
- The GitHub profile links to `https://github.com/vedsharma14863`.
- Skill groups do not use invented scores or proficiency percentages.

The page uses Google Fonts and Unsplash-hosted image URLs, so those visuals
require an internet connection. If self-hosting is preferred, put replacement
images under `public/images/` and update their entries in `src/data/portfolio.ts`
and `src/App.tsx`.
