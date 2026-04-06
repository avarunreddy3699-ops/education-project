import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Api, type EnrollmentRow } from "../api";

export function DashboardPage() {
  const [rows, setRows] = useState<EnrollmentRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await Api.enrollments();
        if (!cancelled) setRows(list);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) return <p className="error-banner">{error}</p>;
  if (!rows) return <p className="page-muted">Loading your courses…</p>;

  return (
    <div className="dashboard">
      <header className="page-head">
        <h1>My learning</h1>
        <p>Courses you have joined. Open one to read lessons.</p>
      </header>
      {rows.length === 0 ? (
        <div className="empty-state">
          <p>You have not enrolled yet.</p>
          <Link className="btn primary" to="/courses">
            Browse catalog
          </Link>
        </div>
      ) : (
        <ul className="enroll-list">
          {rows.map((r) => (
            <li key={r.course.id}>
              <div
                className="course-thumb small"
                style={{ "--thumb-hue": `${r.course.thumbnailHue}deg` } as CSSProperties}
              />
              <div>
                <Link to={`/courses/${r.course.id}`}>
                  <h2>{r.course.title}</h2>
                </Link>
                <p>{r.course.summary}</p>
                <div className="course-meta">
                  <span>{r.course.lessonCount} lessons</span>
                  <span>Joined {new Date(r.enrolledAt).toLocaleDateString()}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
