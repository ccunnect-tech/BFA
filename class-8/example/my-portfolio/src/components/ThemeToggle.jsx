import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../theme/ThemeContext";

// This component renders the light/dark switch.
// React topic: Context. It gets the theme from useTheme(), not from props:
// App and Header never had to pass it down.
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <button
      className="icon-button"
      type="button"
      aria-label={`Switch to ${nextTheme} theme`}
      onClick={toggleTheme}
    >
      {theme === "light" ? <FiMoon /> : <FiSun />}
    </button>
  );
}
