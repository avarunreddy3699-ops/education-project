import { useEffect, useState, type CSSProperties } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { Api, type CourseDetail } from "../api";
import { useAuth } from "../auth/AuthContext";

export function CoursePage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const c = await Api.course(id);
        if (!cancelled) setCourse(c);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Not found");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function enroll() {
    if (!id || !user) {
      navigate("/login", { state: { from: `/courses/${id}` } });
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await Api.enroll(id);
      setCourse(await Api.course(id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Enrollment failed");
    } finally {
      setBusy(false);
    }
  }

  if (error && !course) return <p className="error-banner">{error}</p>;
  if (!course) return <p className="page-muted">Loading course…</p>;

  return (
    <article className="course-detail">
      <header
        className="course-hero"
        style={{ "--thumb-hue": `${course.thumbnailHue}deg` } as CSSProperties}
      >
        <div>
          <Link to="/courses" className="back-link">
            ← Catalog
          </Link>
          <p className="eyebrow">{course.level} · {course.instructor}</p>
          <h1>{course.title}</h1>
          <p className="lede">{course.summary}</p>
          <div className="hero-actions">
            {course.enrolled ? (
              <span className="badge enrolled">You are enrolled</span>
            ) : (
              <button type="button" className="btn primary" onClick={enroll} disabled={busy}>
                {busy ? "Enrolling…" : user ? "Enroll free" : "Sign in to enroll"}
              </button>
            )}
          </div>
          {error && <p className="error-inline">{error}</p>}
        </div>
      </header>

      <section className="two-col">
        <div>
          <h2>About this course</h2>
          <p className="description">{course.description}</p>
        </div>
        <aside className="outline">
          <h2>Lessons</h2>
          <ol>
            {course.lessons.map((l) => (
              <li key={l.id}>
                <span className="lesson-title">{l.title}</span>
                <span className="lesson-dur">{l.durationMins} min</span>
              </li>
            ))}
          </ol>
        </aside>
      </section>

      {course.enrolled && (
        <section className="lessons-reader">
          <h2>Lesson materials</h2>
          {course.lessons.map((l) => (
            <div key={l.id} className="lesson-block">
              <h3>{l.title}</h3>
              <div className="md">
                <ReactMarkdown>{l.content ?? ""}</ReactMarkdown>
              </div>
            </div>
          ))}
        </section>
      )}
    </article>
  );
}
