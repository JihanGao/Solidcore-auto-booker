import { SectionCard } from "@/components/section-card";

export default function LoginPage() {
  return (
    <SectionCard
      badge="Login"
      title="Saved member session"
      description="This page will guide the member through a one-time Playwright login flow, then save the authenticated browser session for future release checks and booking runs."
    >
      <ul className="list">
        <li>Start a browser session in headed mode</li>
        <li>Let the user complete email or SMS verification manually</li>
        <li>Persist the final session state locally</li>
        <li>Show the last refresh time and session health</li>
      </ul>
    </SectionCard>
  );
}
