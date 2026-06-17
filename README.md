# Your Persona UI

Frontend-only Next.js prototype for a personal AI assistant experience. The demo user is **Utsav**.

## What is included

- Landing, login, signup, onboarding, dashboard, daily plan, tasks, reminders, assistant, and chat screens.
- Full mock pages for:
  - `/voice-mode`
  - `/mood-tracker`
  - `/insights`
  - `/integrations`
  - `/privacy-center`
  - `/settings`
- Legacy `/memory` route still renders the new Insights screen so older links do not break.
- Zustand/localStorage mock state for profile, mood logs, memories, tasks, reminders, and UI preferences.
- No backend, API routes, OAuth, WhatsApp API, voice API, calendar API, or real authentication.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build check

```bash
npm run build
```

## Notes

- `shadcn` is kept as a dev dependency only.
- The app uses generated shadcn/Radix UI components already present in `src/components/ui`.
- `src/app/globals.css` no longer imports `shadcn/tailwind.css`, which helps avoid accidentally pulling CLI/node-oriented package code into the client build.
