import { SectionCard } from "@/components/section-card";

export default function SettingsPage() {
  return (
    <SectionCard
      badge="Settings"
      title="Operational defaults"
      description="This page will eventually control release-window timing, notification behavior, and safety rails around auto-booking runs."
    >
      <ul className="list">
        <li>Release window days and time range</li>
        <li>Notification providers and summary behavior</li>
        <li>De-duplication lock strategy</li>
        <li>Safety toggles for dry runs versus live booking</li>
      </ul>
    </SectionCard>
  );
}
