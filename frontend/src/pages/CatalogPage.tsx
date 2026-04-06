import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Api, type CourseListItem } from "../api";

function formatMins(m: number): string {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h}h ${r}m` : `${+h}h`;
}

export function CatalogPage() {
  const [courses, setCourses] = useState<CourseListItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await Api.courses();
        if (!cancelled) setCourses(list);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) return <p className="error-banner">{error}</p>;
  if (!courses) return <p className="page-muted">Loading courses…</p>;

  return (
    <div className="catalog">
      <header className="page-head">
        <h1>Course catalog</h1>
        <p>Pick a topic and open the outline. Enrolling unlocks full lesson notes.</p>
      </header>
      <ul className="course-grid">
        {courses.map((c) => (
          <li key={c.id}>
            <Link to={`/courses/${c.id}`} className="course-card">
              <div
                className="course-thumb"
                style={{ "--thumb-hue": `${c.thumbnailHue}deg` } as CSSProperties}
              />
              <div className="course-body">
                <span className="course-level">{c.level}</span>
                <h2>{c.title}</h2>
                <p>{c.summary}</p>
                <div className="course-meta">
                  <span>{c.instructor}</span>
                  <span>{formatMins(c.durationMins)}</span>
                  <span>
                    {c.lessonCount} lesson{c.lessonCount === 1 ? "" : "s"}
                  </span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
