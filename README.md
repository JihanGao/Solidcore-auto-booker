# Solidcore Auto Booker

Local-first `solidcore` auto-booker for active-package members.

The goal of this repo is simple: detect the monthly class release window on the `23rd` or `24th`, then immediately book every class that matches a saved rule without asking for confirmation.

## Product goal

First MVP target:

- One user
- One saved login session
- One booking rule
- One auto-book run per target month
- No payment flow
- No manual confirmation after release is detected

Example MVP rule:

- Studio: `Mosaic`
- Coach: `Mimi K`
- Weekday: `Monday`
- Time: `6:00 PM`
- Action: `book immediately`

## MVP scope

The first version should support:

1. Manual login and saved browser session
2. Release-window detection on the `23rd` and `24th`
3. Rule matching for next month's classes
4. Automatic booking for all exact matches
5. One summary notification after the run finishes
6. Logs, screenshots, and booking history
7. De-duplication so the same target month is not booked twice

## Not in the first version

- Multi-user accounts
- Waitlist automation
- Payment handling
- CAPTCHA or MFA bypass
- Complex rule priority trees
- Cloud-hosted sessions
- Public SaaS deployment

## Product flow

1. User logs in once and saves a member session.
2. Scheduler starts checking during the monthly release window.
3. When next month's classes appear, the system finds all classes matching the booking rule.
4. The booking engine books each matching class one by one.
5. The run is recorded with success and failure details.
6. A summary notification is sent to the user.
7. The target month is locked so the run cannot repeat by accident.

## Proposed UI

The MVP only needs four pages:

- `/login`
  Save or refresh the solidcore session
- `/rule`
  Configure a single booking rule
- `/runs`
  Review recent booking attempts
- `/settings`
  Configure notifications and release-window behavior

## Proposed data model

### `BookingRule`

- `id`
- `enabled`
- `studio`
- `coach`
- `weekday`
- `time`
- `autoBook`
- `releaseDays`

### `BookingRun`

- `id`
- `targetMonth`
- `startedAt`
- `finishedAt`
- `releaseDetected`
- `attemptedCount`
- `bookedCount`
- `failedCount`
- `status`

### `BookingResult`

- `date`
- `studio`
- `coach`
- `time`
- `status`
- `errorMessage`

## Repo structure

```text
app/              Next.js routes for the local UI
components/       Shared UI building blocks
docs/             Product notes and implementation plans
lib/
  booking/        Booking engine types and orchestration
  notifications/  Push and summary message formatting
  solidcore/      Site-specific selectors and workflows
  state/          Rules, runs, and de-duplication state
scripts/          CLI helpers for login, checks, and local automation
```

## What this skeleton includes today

- Product definition and MVP boundary
- Initial Next.js app shell
- Placeholder pages for the four MVP screens
- Shared TypeScript data model for rules and booking runs
- A starter implementation plan in `docs/`

## Next recommended step

Build the rule model and a mock booking-run flow before connecting real Playwright selectors. That gives us a stable UI and state shape before we automate the live booking path.
