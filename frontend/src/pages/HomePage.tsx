import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <div className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Self-paced • Clear lessons • Real structure</p>
        <h1>Learning that respects your attention</h1>
        <p className="lede">
          Browse courses, enroll with one click, and read lesson content in a calm reader. This sample
          portal pairs a small Express API with a React single-page app.
        </p>
        <div className="hero-actions">
          <Link className="btn primary" to="/courses">
            Explore catalog
          </Link>
          <Link className="btn ghost" to="/register">
            Create account
          </Link>
        </div>
      </div>
      <div className="hero-card" aria-hidden>
        <div className="hero-card-inner">
          <span className="mini-tag">Today</span>
          <strong>Continue where you left off</strong>
          <p>Enrollments sync to your profile. Lesson text loads after you join a course.</p>
        </div>
      </div>
    </div>
  );
}
