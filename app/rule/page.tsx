import { SectionCard } from "@/components/section-card";
import { starterRule } from "@/lib/booking/mock-data";

export default function RulePage() {
  return (
    <SectionCard
      badge="Rule"
      title="Single-rule MVP"
      description="The first version only needs one strong rule. Once this flow is stable, we can grow into multiple rules and fallback logic."
    >
      <ul className="list">
        <li>Studio: {starterRule.studio}</li>
        <li>Coach: {starterRule.coach}</li>
        <li>Weekday: {starterRule.weekday}</li>
        <li>Time: {starterRule.time}</li>
        <li>Release days: {starterRule.releaseDays.join(", ")}</li>
      </ul>
    </SectionCard>
  );
}
