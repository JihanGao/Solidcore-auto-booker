# MVP plan

## Objective

Build a local-first auto-booker that books all exact-match classes immediately after the monthly class release window opens.

## First delivery milestone

1. Save a valid solidcore member session
2. Detect next-month release reliably
3. Build and store one booking rule
4. Run a dry-run booking simulation against mock state
5. Replace the dry run with real booking clicks
6. Send one summary notification and lock the month

## Engineering order

1. State model
2. Mock UI flow
3. Session workflow
4. Release detection reuse
5. Booking engine
6. Notification summary
7. Logs and screenshots

## Safety rules

- Never book the same target month twice
- Never book classes outside the exact rule
- Save screenshots before and after each booking attempt
- Fail one class gracefully and continue the rest of the run
