import { createContext, useContext, useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const ThemeContext = createContext(null);
const key = "hotel3d.adminTheme";
export const hotelPalette = theme => theme === "dark" ? "tropical-aqua" : "ice-blue";
const normalize = value => value === "dark" ? "dark" : "light";

export function HotelThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try { return normalize(localStorage.getItem(key)); }
    catch { return "light"; }
  });
  useEffect(() => {
    const sync = event => {
      if (event.key === key || event.key === null) setTheme(normalize(event.newValue));
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try { localStorage.setItem(key, next); }
    catch { /* Keep the preference for this session when storage is unavailable. */ }
  }
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export const useHotelTheme = () => useContext(ThemeContext).theme;

export function ThemeToggle({ showLabel = false }) {
  const { theme, toggle } = useContext(ThemeContext);
  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  return <button type="button" className="admin-theme-toggle" onClick={toggle} aria-label={label} title={label}>
    {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    {showLabel && (theme === "dark" ? "Light mode" : "Dark mode")}
  </button>;
}
