# React Supabase shadcn/ui Auth Template

<div align="center">

<img src=".github/assets/mark.svg" width="120" alt="React Supabase Auth logo" />

**React and Supabase auth, ready to build on.**<br />
A Vite starter with sign-in, sign-up, protected routes and a session hook already wired up, styled with shadcn/ui.

[![License: MIT](https://img.shields.io/github/license/mmvergara/react-supabase-shadcn-auth-template?color=3ECF8E)](./LICENSE.MD)
[![Stars](https://img.shields.io/github/stars/mmvergara/react-supabase-shadcn-auth-template?style=flat&color=3ECF8E)](https://github.com/mmvergara/react-supabase-shadcn-auth-template/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/mmvergara/react-supabase-shadcn-auth-template?color=3ECF8E)](https://github.com/mmvergara/react-supabase-shadcn-auth-template/commits/main)

![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Auth-3ECF8E?logo=supabase&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-new--york-000000?logo=shadcnui&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![TypeScript 7](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)

<a href="https://react-supabase-shadcn-auth-template.vercel.app/"><img src=".github/assets/preview.png" width="840" alt="React Supabase Auth: the protected page inside the sidebar layout, next to the quick start command" /></a>

[Live demo](https://react-supabase-shadcn-auth-template.vercel.app/) · [Quick start](#quick-start) · [Add a protected page](#add-a-protected-page) · [How it works](#how-it-works) · [FAQ](#faq)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmmvergara%2Freact-supabase-shadcn-auth-template&env=VITE_SUPABASE_URL,VITE_SUPABASE_PUBLISHABLE_KEY&envDescription=Your%20Supabase%20project%20URL%20and%20publishable%20key%2C%20from%20the%20Connect%20dialog%20in%20the%20Supabase%20dashboard&envLink=https%3A%2F%2Fsupabase.com%2Fdocs%2Fguides%2Fapi%2Fapi-keys&project-name=react-supabase-auth&repository-name=react-supabase-auth)

</div>

> [!NOTE]
> `main` is trimmed down to the template itself. The landing page and SEO files live on the [`site`](https://github.com/mmvergara/react-supabase-shadcn-auth-template/tree/site) branch.

---

## Why

Every app needs sign-in, but wiring Supabase Auth into React means the same chores each time: a session context, a route guard, sign-up with email confirmation, a layout for signed-in pages. This template does that part, so you start on your app, not the login screen.

<!-- Demo video: drag the .mp4 into GitHub's editor here. -->

## Features

- **Protected routes**: nest a route under `AuthProtectedRoute` and signed-out visitors never see it.
- **Session everywhere**: `useSession()` returns the Supabase session in any component, kept in sync with `onAuthStateChange`.
- **Email sign-in and sign-up**: register with email confirmation, sign in and sign out, using the Supabase publishable key.
- **shadcn/ui app shell**: a collapsible sidebar layout with a user menu, built only from the components it uses.
- **Light and dark mode**: follows the system theme, with a toggle on every page.
- **Tested**: Vitest and Testing Library cover the session, the route guard and the auth page, with Supabase mocked.

## Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset=".github/assets/screenshots/auth-dark.webp" />
        <img src=".github/assets/screenshots/auth-light.webp" alt="The sign-in page with Login and Register tabs, email and password fields" />
      </picture>
      <br /><b>Sign in and sign up</b>
    </td>
    <td align="center" width="50%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset=".github/assets/screenshots/protected-dark.webp" />
        <img src=".github/assets/screenshots/protected-light.webp" alt="The protected page inside the sidebar layout, showing the signed-in user's email, ID and last sign-in time" />
      </picture>
      <br /><b>A protected page with the session</b>
    </td>
  </tr>
</table>

## Quick start

Copy the template without git history or a fork, or click **[Use this template](https://github.com/mmvergara/react-supabase-shadcn-auth-template/generate)** on GitHub:

```bash
npx degit mmvergara/react-supabase-shadcn-auth-template my-app
cd my-app && npm install
```

Requires Node.js 26 (see `.nvmrc`).

1. Create `.env.local` from `.env.example`. Get both values from your project's **Connect** dialog or **Project Settings > API Keys** in the Supabase dashboard. Use the publishable key (`sb_publishable_...`), not the legacy `anon` key.

   ```bash
   VITE_SUPABASE_URL=
   VITE_SUPABASE_PUBLISHABLE_KEY=
   ```

2. In **Authentication > URL Configuration**, set the Site URL to `http://localhost:5173` and add `http://localhost:5173/protected` (plus your production URL) to the Redirect URLs, so email confirmation links work.
3. Run `npm run dev` and open http://localhost:5173.

To deploy, use the **Deploy with Vercel** button above, or import the repo into any static host. `vercel.json` already sends every route to the app.

## Add a protected page

1. Create the page, for example `src/pages/SettingsPage.tsx`.
2. Add it as a child of `AuthProtectedRoute` in `src/router/index.tsx`:

   ```tsx
   {
     path: "/settings",
     lazy: async () => ({
       Component: (await import("../pages/SettingsPage.tsx")).default,
     }),
   },
   ```

3. List it in `navItems` in `src/components/layout/app-sidebar.tsx` if it belongs in the sidebar.

Read the session anywhere with `const { session } = useSession();`.

## How it works

```mermaid
flowchart LR
  A[Supabase Auth] -- onAuthStateChange --> B[SessionProvider]
  B -- useSession --> C[Pages and components]
  B --> D{AuthProtectedRoute}
  D -- signed in --> E[Protected pages]
  D -- signed out --> F[404 page]
```

| File | What it does |
| --- | --- |
| `src/context/SessionContext.tsx` | `SessionProvider` listens to Supabase and shares the session; `useSession()` reads it |
| `src/router/AuthProtectedRoute.tsx` | Renders child routes for signed-in users, inside the sidebar layout |
| `src/router/index.tsx` | All routes. Pages load on first visit |
| `src/Providers.tsx` | Theme, session and toast providers. Add your own here |
| `src/pages/AuthPage.tsx` | Sign-in and sign-up forms |
| `src/components/layout/` | The sidebar and user menu |

Only the shadcn/ui components the app uses are included. Add more with `npx shadcn@latest add <component>`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Typecheck and build to `dist/` |
| `npm test` | Run the tests |
| `npm run lint` | Lint with oxlint |

## Stack

React 19, React Router 8 (data mode), Vite 8, TypeScript 7, Tailwind CSS v4, shadcn/ui (new-york style on the unified `radix-ui` package), Supabase JS v2 and oxlint.

## FAQ

**Is it free to use?**<br />
Yes. It's MIT licensed, so you can use it for personal and commercial projects.

**Which Supabase key do I need?**<br />
Your project URL and the publishable key (`sb_publishable_...`). The legacy `anon` key isn't needed.

**Do I need Next.js or a server?**<br />
No. It's a client-side Vite app. Supabase handles auth, so it deploys to any static host.

**Why does `/protected` show a 404 when I'm signed out?**<br />
`AuthProtectedRoute` renders the 404 page for signed-out visitors, so protected URLs don't reveal that they exist. Swap it for a `<Navigate to="/auth" />` if you'd rather redirect.

## More starter templates

- [React Supabase Auth Template](https://github.com/mmvergara/react-supabase-auth-template)
- [Next.js MongoDB Prisma Auth Template](https://github.com/mmvergara/nextjs-mongodb-prisma-auth-template)
- [Next.js shadcn/ui Supabase Auth Template](https://github.com/mmvergara/nextjs-shadcn-supabase-auth-starter)
- [Next.js Discord Bot Template](https://github.com/mmvergara/nextjs-discord-bot-boilerplate)
- [React Firebase Auth Template](https://github.com/mmvergara/react-firebase-auth-template)
- [Golang Postgres Auth Template](https://github.com/mmvergara/golang-postgresql-auth-template)
- [Vue Golang PostgreSQL Auth Template](https://github.com/mmvergara/vue-golang-postgresql-auth-starter-template)
- [Vue Supabase Auth Template](https://github.com/mmvergara/vue-supabase-auth-starter-template)
- [Remix Drizzle Auth Template](https://github.com/mmvergara/remix-drizzle-auth-template)

## License

[MIT](./LICENSE.MD) © mmvergara
