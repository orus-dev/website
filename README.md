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

## Orus Accounts

Open [Register](http://localhost:3000/register) or [Sign in](http://localhost:3000/sign-in)
directly. Both forms submit email and password to Supabase Auth. Without
configuration the forms stay disabled.

1. Set up the database migration, Before User Created hook and email confirmation
   template in the private `orus` repository under `infra/supabase`. Adding
   the SQL function alone does not restrict registration.
2. Copy `.env.example` to `.env.local` and fill in the project's API URL and
   publishable key. Both values ship to browsers. Never use a secret or service
   role key here.
3. Restart the dev server or rebuild for deployment. Next.js embeds these values
   at build time.

Enter the latest email code on the verification screen. To resume later, open
`/register` and choose **Continue email verification**. Enter the same address
and use **Resend code** if needed. Verification ends its own Supabase session.

Signing in before confirmation opens the same verification step. After verifying,
sign in with your password. A successful sign-in shows the email returned by Auth.
The website keeps the session in memory only. Reloading the page requires signing
in again.
