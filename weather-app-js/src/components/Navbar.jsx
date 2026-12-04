import { NavLink } from "react-router-dom";
import { useSettings } from "../hooks/SettingsContext";
const links = [
    { to: "/", label: "Weather", end: true },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
];
export default function Navbar() {
    const { theme, setTheme } = useSettings();
    return (<header className="navbar">
      <div className="container navbar-inner">
        <span className="brand">Skyline</span>
        <nav aria-label="Main">
          <ul className="nav-links">
            {links.map(({ to, label, end }) => (<li key={to}>
                <NavLink to={to} end={end} className={({ isActive }) => (isActive ? "active" : "")}>
                  {label}
                </NavLink>
              </li>))}
          </ul>
        </nav>
        <button type="button" className="btn btn-ghost" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-pressed={theme === "dark"}>
          {theme === "dark" ? "Dark mode" : "Light mode"}
        </button>
      </div>
    </header>);
}
