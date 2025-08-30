import { NavLink } from "react-router-dom";
import useTheme from "../hooks/useTheme";
import { useState } from "react";

const link = ({ isActive }) =>
  "block px-3 py-2 rounded-xl transition " +
  (isActive ? "bg-black/10 dark:bg-white/10" : "hover:bg-black/5 dark:hover:bg-white/5");

export default function Navbar() {
  const { dark, setDark } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <nav className="backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 dark:bg-black/40 dark:supports-[backdrop-filter]:bg-black/40 sticky top-0 z-50">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 h-14 flex items-center justify-between">
        <NavLink to="/" className="font-bold text-sm sm:text-base">My Portfolio</NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          <NavLink to="/" className={link}>Home</NavLink>
          <NavLink to="/projects" className={link}>Projects</NavLink>
          <NavLink to="/interests" className={link}>Interests</NavLink>
          <NavLink to="/contact" className={link}>Contact</NavLink>
          <NavLink to="/resume" className={link}>Resume</NavLink>
          <button
            onClick={() => setDark(!dark)}
            className="ml-2 px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Toggle dark mode"
          >
            {dark ? "🌙" : "☀️"}
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-xl">
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col gap-2 p-4 bg-white dark:bg-black border-t">
          <NavLink to="/" className={link} onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/projects" className={link} onClick={() => setOpen(false)}>Projects</NavLink>
          <NavLink to="/interests" className={link} onClick={() => setOpen(false)}>Interests</NavLink>
          <NavLink to="/contact" className={link} onClick={() => setOpen(false)}>Contact</NavLink>
          <NavLink to="/resume" className={link} onClick={() => setOpen(false)}>Resume</NavLink>
          <button
            onClick={() => { setDark(!dark); setOpen(false); }}
            className="px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10"
          >
            {dark ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      )}
    </nav>
  );
}
