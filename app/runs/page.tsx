import { SectionCard } from "@/components/section-card";
import { starterRun } from "@/lib/booking/mock-data";

export default function RunsPage() {
  return (
    <SectionCard
      badge="Runs"
      title="Booking history"
      description="This screen should become the operational center for debugging missed bookings, duplicate prevention, and booking outcomes."
    >
      <ul className="list">
        <li>Target month: {starterRun.targetMonth}</li>
        <li>Status: {starterRun.status}</li>
        <li>Attempted classes: {starterRun.attemptedCount}</li>
        <li>Booked classes: {starterRun.bookedCount}</li>
        <li>Failed classes: {starterRun.failedCount}</li>
      </ul>
    </SectionCard>
  );
}
