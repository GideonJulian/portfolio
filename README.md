# Gideon Chinonso Portfolio

An existing React portfolio built with Vite. Its current home page is preserved
with reusable routing and animation infrastructure for its project pages.

## Development

```sh
npm install
npm run dev
```

Run `npm run build` to create the production bundle and `npm run lint` to check
the JavaScript and JSX.

## Routes

- `/` — existing portfolio
- `/projects/phollo`
- `/projects/trackr`
- `/projects/xlar-ai`

Project detail routes share a reusable case-study layout. Project copy and
screenshots live in `src/data/projects.js` and `public/project-assets/`.
Missing role, technology, challenge, or outcome details are called out on the
page instead of being fabricated.

`vercel.json` rewrites client-side routes to the Vite entry point so direct
navigation and refreshes work on Vercel.
