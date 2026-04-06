import { Link, NavLink } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../auth/AuthContext";

export function Layout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();

  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden />
          Lumina Learn
        </Link>
        <nav className="nav">
          <NavLink to="/courses" className={({ isActive }) => (isActive ? "active" : "")}>
            Catalog
          </NavLink>
          {user && (
            <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>
              My learning
            </NavLink>
          )}
        </nav>
        <div className="auth-slot">
          {user ? (
            <>
              <span className="user-pill">{user.fullName}</span>
              <button type="button" className="btn ghost" onClick={logout}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link className="btn ghost" to="/login">
                Sign in
              </Link>
              <Link className="btn primary" to="/register">
                Join
              </Link>
            </>
          )}
        </div>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <span>Lumina Learn — sample education portal</span>
      </footer>
    </div>
  );
}
