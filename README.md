# Orus

The Orus website uses the Next.js App Router, TypeScript and Tailwind CSS.
Run these commands from the repository root with Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To verify and serve the production build, run:

```sh
npm run typecheck
npm run build
npm start
```

The homepage lives in `src/app/page.tsx`. Edit the shared Instagram and GitHub profiles
in `src/components/social-links.tsx`. Theme tokens are in `src/app/globals.css`.
The Cut wordmark, illustrations, Geist font and font license are in `public/assets/`.
