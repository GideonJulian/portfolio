# Gideon Chinonso Portfolio

An existing React portfolio built with Vite. Its current home page is preserved
while routing and reusable animation infrastructure are prepared for future
section-by-section updates.

## Development

```sh
npm install
npm run dev
```

Run `npm run build` to create the production bundle and `npm run lint` to check
the JavaScript and JSX.

## Routes

- `/` — existing portfolio
- `/projects/afrophuket`
- `/projects/luckywho`
- `/projects/sellza`
- `/projects/veyra`
- `/projects/alphasync`

Project detail pages are intentionally empty until their content is provided.
`vercel.json` rewrites client-side routes to the Vite entry point so direct
navigation and refreshes work on Vercel.
