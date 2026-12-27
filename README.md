# Shreyank Parmar

[Visit my portfolio](https://shreyank-parmar.vercel.app/)

I’m a Computer Science and Design student at SVIT Vasad, graduating in 2027. My portfolio includes four projects and the engineering decisions behind them.

- [ISL Connect](https://shreyank-parmar.vercel.app/projects/isl-connect) — how I worked on steadier sign predictions for webcam practice in a team project.
- [Developer Snippet Vault](https://shreyank-parmar.vercel.app/projects/developer-snippet-vault) — how I tested that one user can’t access another user’s code snippets.
- [Smart Campus](https://shreyank-parmar.vercel.app/projects/smart-campus) — how I traced a duplicate ticket to two updates to the same list.
- [LinkWatch](https://shreyank-parmar.vercel.app/projects/linkwatch) — how I monitor network availability with Python.

Each case study includes a recording, links to the source and a local test report. Watch the demos without signing in. [Compare six simulated network checks](https://shreyank-parmar.vercel.app/projects/linkwatch#explore) or [explore the three design studies](https://shreyank-parmar.vercel.app/#design).

## Development

The site uses React, TypeScript and Vite. Run `npm ci` and `npm run dev` to start it locally. Use `npm run build` to generate the static site in `dist`. The build generates HTML for the homepage and four case studies, along with [sitemap.xml](https://shreyank-parmar.vercel.app/sitemap.xml) and robots.txt.

Project content lives in `src/projects.ts`, illustrations in `src/Artwork.tsx` and recordings in `public/demos`. The public résumé is a separate copy prepared for the website.
