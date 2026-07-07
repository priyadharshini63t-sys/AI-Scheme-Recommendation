import React from "react";

export default function Navbar({ 
  currentLang, 
  onLangChange, 
  theme, 
  onThemeToggle, 
  user, 
  onAuthClick, 
  onLogout,
  labels 
}) {
  return (
    <header className="navbar no-print">
      <div className="container navbar-container">
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            background: "linear-gradient(135deg, #6366f1, #0ea5e9)",
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: "bold",
            fontSize: "1.2rem",
            boxShadow: "0 4px 10px rgba(99, 102, 241, 0.3)"
          }}>
            G
          </div>
          <div>
            <h1 style={{ fontSize: "1.25rem", fontWeight: 800, margin: 0, fontFamily: "var(--font-display)" }}>
              <span className="text-gradient">GovScheme</span> AI
            </h1>
            <p style={{ fontSize: "0.65rem", color: "var(--text-muted)", margin: 0, fontWeight: 500 }}>
              {labels.title}
            </p>
          </div>
        </div>

        {/* Toolbar */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Language Selector */}
          <div className="input-container" style={{ width: "auto" }}>
            <select 
              value={currentLang} 
              onChange={(e) => onLangChange(e.target.value)}
              className="form-select"
              style={{ padding: "0.5rem 2rem 0.5rem 1rem", fontSize: "0.85rem", background: "var(--bg-glass)", border: "1px solid var(--border-glass)" }}
            >
              <option value="en">English (EN)</option>
              <option value="hi">हिन्दी (HI)</option>
              <option value="ta">தமிழ் (TA)</option>
              <option value="te">తెలుగు (TE)</option>
              <option value="es">Español (ES)</option>
            </select>
            <div style={{ position: "absolute", right: "10px", pointerEvents: "none", fontSize: "0.75rem", color: "var(--text-muted)" }}>
              ▼
            </div>
          </div>

          {/* Theme Switcher */}
          <button 
            className="btn-icon" 
            onClick={onThemeToggle} 
            title="Toggle Theme"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Auth Button */}
          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{user.name}</span>
                <span className="badge badge-success" style={{ fontSize: "0.6rem", padding: "0.1rem 0.4rem" }}>{labels.verified}</span>
              </div>
              <button 
                className="btn btn-secondary" 
                onClick={onLogout}
                style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}
              >
                {labels.logout}
              </button>
            </div>
          ) : (
            <button 
              className="btn btn-primary" 
              onClick={onAuthClick}
              style={{ padding: "0.5rem 1.25rem", fontSize: "0.85rem" }}
            >
              {labels.login}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
