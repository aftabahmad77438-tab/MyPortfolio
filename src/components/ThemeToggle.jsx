import { useTheme } from "../context/ThemeContext.jsx";
import { SunIcon, MoonIcon } from "./Icons.jsx";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      <span className="theme-toggle__track">
        <span className="theme-toggle__thumb">
          {isDark ? <MoonIcon width={14} height={14} /> : <SunIcon width={14} height={14} />}
        </span>
      </span>
    </button>
  );
}
