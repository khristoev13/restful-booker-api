# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Playwright Test + TypeScript API test suite (no browsers, no app code) for the public demo API <https://restful-booker.herokuapp.com> ([API docs](https://restful-booker.herokuapp.com/apidoc/index.html)). Requires Node.js 20+.

## Commands

```bash
npm install
npm test                    # all tests
npm run test:smoke          # --grep @smoke (happy paths: lifecycle, partial update)
npm run test:negative       # --grep @negative (edge cases)
npm run lint                # ESLint (type-aware), plus spec-only rules
npm run typecheck           # tsc --noEmit
npm run format              # Prettier --write (single quotes, 120 cols; see .prettierrc.json)
npm run format:check        # Prettier --check, also run in CI
npm run report              # open last HTML report

# Single file / single test
npx playwright test tests/booking/booking-negative.spec.ts
npx playwright test -g "cannot modify a booking without a token"
npx playwright test tests/auth/auth.spec.ts:6     # by line
```

CI (`.github/workflows/api-tests.yml`) runs `lint` → `format:check` → `typecheck` → `test` on push to `main` and on PRs. With `CI` set, Playwright uses 1 worker, 2 retries, and `forbidOnly` (a committed `test.only` fails the run).

## Architecture

The layers, from the spec outward:

1. **Specs** (`tests/<resource>/*.spec.ts`) import `test` and `expect` from `fixtures/fixtures.helpers`, never from `@playwright/test`.
2. **Fixtures** (`fixtures/fixtures.helpers.ts`) extend the base `test` with:
   - `authApi`, `bookingApi`: API clients wrapping Playwright's `request` context.
   - `token`: an admin token, obtained via `AuthApi.getToken(ADMIN)`.
   - `existingBooking`: creates a booking before the test and deletes it afterwards (cleanup ignores failure, since the test may have deleted it). Use it whenever a test needs a booking but isn't testing creation.
3. **API clients** (`api/*.api.ts`): one class per resource. Methods return the raw `APIResponse` so specs can assert on status/body, except for the `getToken` convenience method. Specs never build URLs or headers themselves. Auth is sent as a `Cookie: token=<token>` header; if you omit `token`, the request goes out unauthenticated, which is how the negative tests produce 403s.
4. **Test data** (`test-data/`): `buildBooking(overrides)` is the booking factory. It makes a unique `lastname` (`Tester-<timestamp>`) because the demo API is shared and public. `MESSAGES` holds the expected plain-text error bodies. `users.ts` derives `ADMIN` and `INVALID_USER` from env.
5. **Config** (`config/env.ts`): loads `.env` via dotenv, falling back to the public demo credentials (`admin` / `password123`), so no `.env` is required. `playwright.config.ts` takes `baseURL` from here.
6. **Types** (`types/booking.ts`): request/response shapes. Cast `response.json()` results to these.

`playwright.config.ts` sets `Accept: application/json` globally. Without it, the API can answer 418 instead of JSON.

## API quirks (assert the actual behavior, don't "fix" it)

- `POST /auth` with bad credentials returns **200** with `{"reason":"Bad credentials"}`. There is no token and no error status.
- `POST /booking` with missing required fields returns **500**, not 400.
- `DELETE /booking/:id` returns **201** with body `Created`.
- Error bodies like `Forbidden` and `Not Found` are plain text, so read them with `response.text()`, not `.json()`.

When a test asserts a quirk, add a short comment saying so (e.g. `// Known API behavior: ...`).

## Spec conventions (lint-enforced in `**/*.spec.ts`)

- No loops (`for`, `while`, `.forEach`). Put iteration in a helper or client.
- No timeouts (`setTimeout`, `test.slow`, `timeout:` properties, etc.).
- No `console.*`, no `page.pause()`.
- `test.skip` is allowed for known bugs, but only with a TODO comment giving the reason. `test.only` is allowed locally (CI rejects it).
- Group multi-step test logic with `test.step()`.
- Tag tests with `{ tag: '@smoke' }` or `{ tag: '@negative' }` so the npm grep scripts pick them up.
- ESLint uses `recommendedTypeChecked`, so floating promises and unsafe `any` are errors everywhere, not just in specs.
