import type { BookingRule, BookingRun } from "./types";

export const starterRule: BookingRule = {
  id: "mosaic-monday-6pm-mimi-k",
  enabled: true,
  studio: "Mosaic",
  coach: "Mimi K",
  weekday: "Monday",
  time: "6:00 PM",
  autoBook: true,
  releaseDays: [23, 24],
};

export const starterRun: BookingRun = {
  id: "run-2026-05",
  targetMonth: "2026-05",
  startedAt: "2026-04-23T00:06:00-04:00",
  finishedAt: "2026-04-23T00:07:42-04:00",
  releaseDetected: true,
  attemptedCount: 4,
  bookedCount: 3,
  failedCount: 1,
  status: "completed",
  results: [
    {
      date: "2026-05-04",
      studio: "Mosaic",
      coach: "Mimi K",
      time: "6:00 PM",
      status: "booked",
    },
    {
      date: "2026-05-11",
      studio: "Mosaic",
      coach: "Mimi K",
      time: "6:00 PM",
      status: "booked",
    },
    {
      date: "2026-05-18",
      studio: "Mosaic",
      coach: "Mimi K",
      time: "6:00 PM",
      status: "failed",
      errorMessage: "Class appeared, but Book button was disabled during the first pass.",
    },
    {
      date: "2026-05-25",
      studio: "Mosaic",
      coach: "Mimi K",
      time: "6:00 PM",
      status: "booked",
    },
  ],
};
