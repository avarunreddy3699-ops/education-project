const TOKEN_KEY = "lumina_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null): void {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function api<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const token = getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(path, { ...options, headers });
  const text = await res.text();
  const data = text ? (JSON.parse(text) as unknown) : null;

  if (!res.ok) {
    const err = data as { error?: string } | null;
    throw new Error(err?.error ?? `Request failed (${res.status})`);
  }
  return data as T;
}

export type User = {
  id: string;
  email: string;
  fullName: string;
  role: string;
};

export type CourseListItem = {
  id: string;
  title: string;
  summary: string;
  instructor: string;
  durationMins: number;
  level: string;
  thumbnailHue: number;
  lessonCount: number;
  enrollmentCount: number;
};

export type Lesson = {
  id: string;
  title: string;
  orderIndex: number;
  durationMins: number;
  content: string | null;
};

export type CourseDetail = {
  id: string;
  title: string;
  summary: string;
  description: string;
  instructor: string;
  durationMins: number;
  level: string;
  thumbnailHue: number;
  enrolled: boolean;
  lessons: Lesson[];
};

export type EnrollmentRow = {
  enrolledAt: string;
  course: Omit<CourseListItem, "lessonCount" | "enrollmentCount"> & {
    lessonCount: number;
  };
};

export const Api = {
  health: () => api<{ ok: boolean }>("/api/health"),
  register: (body: { email: string; password: string; fullName: string }) =>
    api<{ user: User; token: string }>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  login: (body: { email: string; password: string }) =>
    api<{ user: User; token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  courses: () => api<CourseListItem[]>("/api/courses"),
  course: (id: string) => api<CourseDetail>(`/api/courses/${id}`),
  enroll: (id: string) =>
    api<{ message: string }>(`/api/courses/${id}/enroll`, { method: "POST" }),
  me: () => api<User>("/api/me"),
  enrollments: () => api<EnrollmentRow[]>("/api/me/enrollments"),
};
