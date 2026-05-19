# Next Airline - Frontend Screening Assignment

## How to run

```bash
npm install
npm run dev
```

Open http://localhost:3000 in the browser.

## Completed requirements

- Fixed app bugs so the web app can run and update logs correctly.
- Added **Print avg time to console** button.
- The average travel time is calculated by matching each passenger's departure log with their arrival log.
- Passengers without an arrival log are ignored.
- The result is printed with `console.table()`.

## Extra selected

- Optimized average result lookup by precomputing route averages with `useMemo`, so clicking the print button only prints the already-prepared result.
- Refactored shared types and average calculation logic into separate files:
  - `app/(flightlog)/flightlog.types.ts`
  - `app/(flightlog)/flightlog.utils.ts`

## Notes

The initial completed route is:

```text
cherprang: bangkok -> tokyo, travel time = 5
```

`sita` is not included because she has a departure log but no arrival log.
