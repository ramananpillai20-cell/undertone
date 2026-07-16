# Undertone — Build Plan

A mobile-first color analysis quiz with paid full report. Single flow, on-brand editorial design, Razorpay checkout, Resend email delivery.

## Stack decisions

- **Frontend**: TanStack Start (already scaffolded), Tailwind v4, shadcn.
- **Backend**: Lovable Cloud (Supabase under the hood) for storing quiz sessions, scores, email, and payment status.
- **Payments**: Razorpay Checkout (UPI + cards) — not a native integration, wired via their standard JS + server-side order create + signature verification.
- **Server logic**: TanStack server routes under `src/routes/api/public/*` for Razorpay order create, payment verify, and Resend email trigger (equivalent to the "edge function" in the spec — Supabase Edge Functions aren't needed here because this project already has server runtime).
- **Email**: Resend HTTP API, called after verified payment.

## Secrets required

Before payment/email work: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RESEND_API_KEY`, and a `FROM_EMAIL` (Resend verified sender). The publishable Razorpay key ID is also exposed to the client via `VITE_RAZORPAY_KEY_ID`.

## Data model (one table)

`quiz_sessions`:
- `id` (uuid, pk)
- `gender` ('male' | 'female')
- `answers` (jsonb) — question index → option
- `scores` (jsonb) — {warm, cool, light, dark, bright, muted}
- `dominant`, `secondary`, `season` (text)
- `email` (text, nullable until paywall)
- `razorpay_order_id`, `razorpay_payment_id` (text, nullable)
- `paid` (bool, default false)
- `email_sent_at` (timestamptz, nullable)
- `created_at` timestamptz default now()

RLS: anon can INSERT and SELECT/UPDATE only their own row by id (row id acts as opaque token stored client-side). Payment `paid=true` only ever set server-side via service role after signature verification. Public policies allow anon SELECT for their id and UPDATE limited fields (email, answers, scores, dominant, secondary, season) — never `paid`.

## Screens (single-page, routed step state in URL/session id)

```
/           HookScreen (headline, tagline, gender select) → creates session row
/quiz       one question at a time, progress bar, back button
/result     free teaser: season + tagline + 3-4 unlabeled swatches + CTA
/unlock     email input + Razorpay checkout
/report     full report (gated on paid=true from server fetch)
```

All under a single warm-neutral layout with serif display font + clean sans body.

## Scoring

Six accumulators (warm/cool, light/dark, bright/muted). At end:
- For each axis compute margin = |a-b|; the axis winner is the higher side.
- Dominant = trait with largest margin across all six.
- Secondary = trait with 2nd largest margin (from a different axis).
- Ties: fall back to axis priority Temperature > Chroma > Depth (per spec's lookup coverage).
- Map (dominant, secondary) → season via the exact table.

## Data content

Ship two constants: `WOMEN_QUESTIONS` (14) and `MEN_QUESTIONS` (15), each option carrying `{label, deltas: {warm?, cool?, ...}, swatches?: string[], images?: string[]}`. Season report + teaser content as a `SEASONS` map keyed by season name (palette hex + all copy from spec).

Visuals: for swatch-based questions, render actual color blocks (hex chosen to match spec descriptions). For jewelry/hair Q2/Q4/Q8: generate small reference images with `imagegen` (gold vs silver ring; hair color strip; b/w block).

## Payment flow

1. `/unlock` submits email → PATCH session with email → POST `/api/public/razorpay/create-order` with sessionId → returns `order_id`.
2. Client opens Razorpay Checkout with `VITE_RAZORPAY_KEY_ID`, order_id, prefill email, amount 14900 paise INR.
3. On success handler → POST `/api/public/razorpay/verify` with `{order_id, payment_id, signature, sessionId}`.
4. Server verifies HMAC-SHA256(order_id + "|" + payment_id, KEY_SECRET) === signature. If valid, use `supabaseAdmin` to set `paid=true`, `razorpay_*`, then call Resend with rendered HTML report. Store `email_sent_at`.
5. Client navigates to `/report`.

## Report screen

Season name + subtitle, 2-3 sentence explanation referencing their dominant/secondary trait, 5-color palette as large fabric-style swatches (rounded, soft shadow), best neutral / statement / metal / avoid blocks, styling note paragraph, and a `ShareCard` section sized 9:16 (aspect-[9/16]) with html2canvas-based download button.

## Email

`renderReportEmail(season, dominant, secondary)` returns table-based HTML with inline styles. Same content depth as on-screen. Subject: "Your Undertone results are in — here's your full color palette".

## Steps in order

1. Enable Lovable Cloud, create migration for `quiz_sessions` with RLS + grants.
2. Add Razorpay + Resend secrets (ask user).
3. Design system: warm off-white bg (`oklch(0.98 0.01 80)`), warm ink foreground, single accent (terracotta `oklch(0.65 0.15 40)`), serif display via Google Fonts link in `__root.tsx` (e.g. Fraunces + Inter).
4. Content constants (questions, seasons, teasers).
5. Generate 3 reference images with imagegen (gold-vs-silver, hair strip, b/w block).
6. Routes + components: HookScreen, QuizScreen, ResultScreen, UnlockScreen, ReportScreen, ShareCard.
7. Server routes: create-order, verify (also triggers Resend).
8. Wire Razorpay checkout script (loaded on demand in UnlockScreen).
9. HTML email renderer.
10. QA the flow end-to-end (dev: mock verify path guarded by a test flag only if user hasn't provided Razorpay keys yet).

## Open questions before I start

I'll ask the user for the Razorpay + Resend credentials and the from-email domain, since the flow can't function end-to-end without them. Everything else in the spec is fully specified.
