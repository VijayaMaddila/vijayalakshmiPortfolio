import { useState } from "react";
import "./navBar.css";

function NavBar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => scrollTo("hero")}>
        Vijayalakshmi
      </div>
      <button className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </button>
      <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <li onClick={() => scrollTo("hero")}>Home</li>
        <li onClick={() => scrollTo("about")}>About</li>
        <li onClick={() => scrollTo("skills")}>Skills</li>
        <li onClick={() => scrollTo("projects")}>Projects</li>
        <li onClick={() => scrollTo("contact")}>Contact</li>
        <li>
          <button className="theme-toggle" onClick={toggleTheme} title={theme === "color" ? "Switch to B&W" : "Switch to Color"}>
            <span className="theme-toggle-icon">{theme === "color" ? "☀" : "🌙"}</span>
            <span className="theme-toggle-label">{theme === "color" ? "Color" : "B&W"}</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
