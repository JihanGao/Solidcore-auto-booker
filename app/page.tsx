import { SectionCard } from "@/components/section-card";
import { starterRule, starterRun } from "@/lib/booking/mock-data";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="panel hero-card">
          <span className="badge">MVP focus</span>
          <h2 style={{ margin: 0, fontSize: "clamp(26px, 3vw, 40px)" }}>
            Detect the drop, book the month, send one clean summary.
          </h2>
          <p className="subtitle">
            The first version of this repo is intentionally narrow: one member, one saved session, one booking rule,
            and one automatic booking run per target month.
          </p>
          <div className="hero-grid">
            <div className="metric">
              <h3>Primary rule</h3>
              <p>
                {starterRule.studio} / {starterRule.weekday} / {starterRule.time}
                <br />
                Coach: {starterRule.coach}
              </p>
            </div>
            <div className="metric">
              <h3>Release window</h3>
              <p>Checks focus on the 23rd and 24th, then lock the target month after one completed run.</p>
            </div>
            <div className="metric">
              <h3>Booking policy</h3>
              <p>No extra confirmation after release detection for active-package members with a valid session.</p>
            </div>
            <div className="metric">
              <h3>Operator visibility</h3>
              <p>Every run should leave behind logs, screenshots, and a booking summary notification.</p>
            </div>
          </div>
        </div>

        <div className="panel placeholder">
          <span className="badge">Latest mock run</span>
          <strong>
            {starterRun.bookedCount} booked / {starterRun.failedCount} failed
          </strong>
          <p className="subtitle">
            This is placeholder data for the future Runs screen. We will replace it with real booking history once the
            state model is wired up.
          </p>
          <ul className="list">
            {starterRun.results.map((result) => (
              <li key={result.date}>
                {result.date}: {result.status}
                {result.errorMessage ? ` - ${result.errorMessage}` : ""}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-grid">
        <SectionCard
          badge="Boundary"
          title="What this repo should do first"
          description="Ship a reliable single-rule auto-book flow before adding generalized multi-rule complexity."
        >
          <ul className="list">
            <li>Manual login and saved session</li>
            <li>Release detection on the 23rd and 24th</li>
            <li>Exact rule matching for Mosaic / Mimi K / Monday / 6:00 PM</li>
            <li>Automatic booking and one summary notification</li>
          </ul>
        </SectionCard>

        <SectionCard
          badge="Roadmap"
          title="What should wait for phase two"
          description="The product gets much easier to reason about if we delay the broad feature set."
        >
          <ul className="list">
            <li>Multiple rules with priority order</li>
            <li>Fallback studios or alternate time slots</li>
            <li>Waitlist handling</li>
            <li>Team or multi-user support</li>
          </ul>
        </SectionCard>
      </section>
    </>
  );
}
