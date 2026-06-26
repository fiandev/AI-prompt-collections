import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useRouter } from "../context/RouterContext";
import { SearchBar } from "./SearchBar";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <button className="navbar-brand" onClick={() => navigate("/")}>
          <span className="brand-icon">&#9733;</span>
          <span className="brand-text">AI Prompts</span>
        </button>

        <div className="navbar-search">
          <SearchBar />
        </div>

        <div className="navbar-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            )}
          </button>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileMenuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <SearchBar />
          <MobileNavLinks onNavigate={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </nav>
  );
}

function MobileNavLinks({ onNavigate }: { onNavigate: () => void }) {
  const { navigate, currentPath } = useRouter();

  const links = [
    { path: "/", label: "Home" },
    { path: "/prompts", label: "Prompts" },
    { path: "/models", label: "Models" },
    { path: "/resources", label: "Resources" },
    { path: "/guides", label: "Guides" },
    { path: "/use-cases", label: "Use Cases" },
  ];

  return (
    <>
      {links.map((link) => (
        <button
          key={link.path}
          className={`mobile-nav-link ${currentPath === link.path ? "active" : ""}`}
          onClick={() => {
            navigate(link.path);
            onNavigate();
          }}
        >
          {link.label}
        </button>
      ))}
    </>
  );
}
