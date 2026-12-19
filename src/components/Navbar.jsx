import React, { useState, useEffect } from "react";

const NAV_ITEMS = [
  { id: "about", label: "ABOUT" },
  { id: "projects", label: "WORK" },
  { id: "arsenal", label: "STACK" },
  { id: "journey", label: "JOURNEY" },
  { id: "contact", label: "CONTACT" },
];

export default function Navbar({ soundEnabled, onToggleSound, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const sections = ["hero", ...NAV_ITEMS.map((i) => i.id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNav = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="ed-navbar">
      <div className="ed-navbar-inner">
        <button
          type="button"
          className="ed-brand"
          onClick={() => handleNav("hero")}
          aria-label="Scroll to top"
        >
          MITESH YADAV
        </button>

        <nav className="ed-nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`ed-nav-btn ${isActive ? "is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="ed-nav-actions">
          <button
            type="button"
            onClick={onToggleSound}
            className={`ed-sound-btn ${soundEnabled ? "is-on" : ""}`}
            aria-label={soundEnabled ? "Mute ambient audio" : "Play ambient audio"}
            aria-pressed={soundEnabled}
          >
            {soundEnabled ? "SOUND: ON" : "SOUND: OFF"}
          </button>

          <button
            type="button"
            className="ed-mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="ed-mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`ed-mobile-link ${activeId === item.id ? "is-active" : ""}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
