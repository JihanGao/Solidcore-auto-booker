export type BookingRule = {
  id: string;
  enabled: boolean;
  studio: string;
  coach: string;
  weekday: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  time: string;
  autoBook: boolean;
  releaseDays: number[];
};

export type BookingResultStatus = "booked" | "skipped" | "failed";

export type BookingResult = {
  date: string;
  studio: string;
  coach: string;
  time: string;
  status: BookingResultStatus;
  errorMessage?: string;
};

export type BookingRunStatus = "idle" | "detected" | "booking" | "completed" | "failed";

export type BookingRun = {
  id: string;
  targetMonth: string;
  startedAt: string;
  finishedAt?: string;
  releaseDetected: boolean;
  attemptedCount: number;
  bookedCount: number;
  failedCount: number;
  status: BookingRunStatus;
  results: BookingResult[];
};
