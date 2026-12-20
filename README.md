# PhotoStore — Cameras & Photo Contest App

This is a responsive web application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **React Hook Form**, **Zod**, and **TanStack Query**, backed by a Next.js **Route Handler** (`/api/contest`). It combines a camera catalog with dynamic `[slug]` routes and an open-call photo contest with schema-driven validation, accessible error feedback, and live updates of submitted entries.

- **Vercel deployment:** https://mission6-ly27w6cfi-noemieguillaume52-3055.vercel.app
- **Persistence note:** Contest submissions are stored in an **in-memory store** (`src/lib/contest-store.ts`), so data resets when the server restarts or across serverless invocations.

---

## AI Usage

- **Tools used:** Gemini

- **Parts developed with AI:**

  - Wiring `useMutation` and `useQuery` with `queryClient.invalidateQueries` and form `reset()` so new submissions appear immediately without reloading the page.
  - Adding loading, error, and empty states to `SubmissionsList`, along with accessible form attributes (`aria-invalid`, `aria-describedby`, `role="alert"`), modal focus restoration (`DetailModal`), and feedback.
  - Building and refining the CSS (Tailwind CSS v4 `@theme` and dark mode toggle) as well as root error boundaries (`error.tsx`, `not-found.tsx`).

- **Parts written by hand:**

  - Project folder structure (`src/app/`, `src/components/`, `src/lib/`, `src/schemas/`, `src/services/`) and initial React Hook Form + Zod setup.
  - Validation rules in `photoContestSchema.ts` (including enums, URL/email checks, copyright/terms literals, and cross-field rules) and API calls in `submissionService.ts`.

- **Prompts Example:**

  1. *"I would like the submission to appear directly on the screen with the others when I submit my form, without the page having to reload."*

  2. *"For now, I can submit my form and the submission is saved in the store, but I would like the entries displayed on the screen. Create the get function."*

---

## Autopsy

Problems Encountered:
- **Port `3001` vs. Next.js Route Handler:** Initially (in the Vite + `json-server` version), I didn't understand why we had to use port `3001` instead of the frontend port.
  **Decision made:** When migrating to Next.js 16 App Router, I replaced `json-server` with a Route Handler (`src/app/api/contest/route.ts`) so both frontend and API run on the same app/port.
- **Zod / React Hook Form type mismatch:** I got TypeScript errors in `ContestForm.tsx` on `acceptsRules` / `acceptsTerms` (`false` not assignable to `true`) and `handleSubmit(onSubmit)` because Zod's `input` type and `output` type differed.
  **Decision made:** I exported both `ContestFormInput` (`z.input`) and `ContestFormValues` (`z.output`) and typed `useForm<ContestFormInput, unknown, ContestFormValues>` properly.
- **In-memory persistence on `/api/contest`:** Submissions are not persisted in a database.
  **Decision made:** Kept an in-memory store for the M6 scope and documented this limitation clearly in the README.