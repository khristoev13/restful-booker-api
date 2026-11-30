# Restful Booker: API Tests

Playwright Test + TypeScript API tests for <https://restful-booker.herokuapp.com> ([API docs](https://restful-booker.herokuapp.com/apidoc/index.html)).

## Setup

Requires Node.js 20 or newer. No browsers are needed.

```bash
npm install
```

## Run

| Command                 | What it does                 |
| ----------------------- | ---------------------------- |
| `npm test`              | All tests                    |
| `npm run test:smoke`    | Happy-path tests only        |
| `npm run test:negative` | Edge cases only              |
| `npm run report`        | Open the last HTML report    |
| `npm run lint`          | ESLint, including spec rules |
| `npm run typecheck`     | TypeScript check             |
| `npm run format`        | Prettier: format all files   |
| `npm run format:check`  | Prettier: check formatting   |

## Coverage

| Spec                                           | Scenario                                                                      |
| ---------------------------------------------- | ----------------------------------------------------------------------------- |
| `tests/booking/booking-lifecycle.spec.ts`      | Authorize → create → modify → check changes → delete → check it is gone (404) |
| `tests/booking/booking-partial-update.spec.ts` | Partial update (PATCH) changes only the given fields, and the change is saved |
| `tests/booking/booking-negative.spec.ts`       | Update without a token gives 403 and leaves the booking unchanged             |
| `tests/booking/booking-negative.spec.ts`       | Create without required fields is rejected                                    |
| `tests/auth/auth.spec.ts`                      | Invalid credentials return no token                                           |

### Known API quirks the tests account for

- `POST /auth` with bad credentials returns **200** with `{"reason":"Bad credentials"}`.
- `POST /booking` with missing fields returns **500** instead of 400.
- `DELETE /booking/:id` returns **201 Created**.

## Structure

```
api/          API clients (one class per resource)
config/       Environment settings
fixtures/     `test` and `expect` used by every spec
test-data/    Users, booking factory, messages
types/        Request and response types
tests/        Specs, grouped by resource
```

## Configuration

The defaults in `config/env.ts` are the public demo values. To override them, copy `.env.example` to `.env`; `.env` is never committed.

## Conventions

- Import `test` and `expect` from `fixtures/fixtures.helpers`, not from `@playwright/test`.
- Requests go through the clients in `api/`; specs never build URLs or headers.
- Use the `existingBooking` fixture when a test needs a booking but is not about creating one. It deletes the booking afterwards.
- Group test logic with `test.step()`.
- Spec files must not contain loops, timeouts, `console.log()` or `page.pause()`. `npm run lint` enforces this.

The GitHub Actions workflow in `.github/workflows/api-tests.yml` runs lint, the formatting check, typecheck and the tests on every push and pull request.
