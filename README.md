# Shreyank Parmar · Portfolio

`React` `TypeScript` `Tailwind CSS` `Vite`

[Portfolio](https://shreyank-parmar.vercel.app/) · [Design work](https://shreyank-parmar.vercel.app/#design)

React, TypeScript, Tailwind CSS and Vite. The Code view highlights ISL Connect, Developer Snippet Vault and Smart Campus. Each walkthrough illustrates a workflow locally so visitors can explore without an account. Links to the repositories and hosted apps are separate.

## Local development

Run `pnpm install --frozen-lockfile` and `pnpm dev`. Before publishing, run `pnpm typecheck` and `pnpm build`. Use `pnpm preview` to inspect the production build in `dist/`.

## Content

- Edit featured projects and walkthroughs in `src/projects.ts`. The dialog and card layout live in `src/ProjectCard.tsx`.
- Update the introduction, design work and contact links in `src/App.tsx`.
- Keep compressed screenshots in `public/previews/` and the public résumé in `public/Shreyank_Parmar_Resume.pdf`.
- Check the sharing image in `public/social.jpg` when changing the introduction. Review metadata in `index.html` and `.figma/make/site.json`.

Check both views on mobile and desktop. Open each walkthrough with the keyboard, step through it, press Escape and verify focus returns to its button.
