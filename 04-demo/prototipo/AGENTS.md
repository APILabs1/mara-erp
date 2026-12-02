# AGENTS.md

React + Supabase auth starter template (Vite, React Router 8, shadcn/ui, Tailwind v4).

## Commands

- `npm run dev`: dev server on http://localhost:5173 (needs `.env.local`, see `.env.example`)
- `npm test`, `npm run lint`, `npm run build`

## Where things live

- Routes: `src/router/index.tsx`. Protected pages are children of `AuthProtectedRoute`.
- Session: `SessionProvider` and `useSession()` in `src/context/SessionContext.tsx`, mounted in `src/Providers.tsx`
- Sidebar links for protected pages: `src/components/layout/app-sidebar.tsx`
- App logo: `public/logo.svg`

## Conventions

- Only the shadcn/ui components in use are in `src/components/ui/`. Add more with `npx shadcn@latest add <component>`.
- Keep the `onAuthStateChange` callback in `SessionContext.tsx` synchronous; awaiting other Supabase calls inside it can deadlock.
