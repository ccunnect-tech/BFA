import { createContext, useContext, useEffect, useState } from "react";

// React topic: Context.
// Context shares a value with ANY component inside the provider,
// without passing props through every level in between.
const ThemeContext = createContext(null);

// This function reads the saved theme, or "light" the first time.
function readSavedTheme() {
  return localStorage.getItem("theme") || "light";
}

// This component holds the theme and gives it to everything inside it (see main.jsx).
export function ThemeProvider({ children }) {
  // React topic: State. Passing a function means it runs only once, on the first render.
  const [theme, setTheme] = useState(readSavedTheme);

  // React topic: useEffect with a dependency.
  // This runs after the page is drawn, and again every time `theme` changes.
  useEffect(() => {
    // Put data-theme="dark" on <html>, so the CSS can change the colours.
    document.documentElement.dataset.theme = theme;
    // Remember the choice for the next visit.
    localStorage.setItem("theme", theme);
  }, [theme]);

  // This function flips between light and dark.
  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  // Everything inside <ThemeProvider> can now read { theme, toggleTheme }.
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
  );
}

// React topic: Custom hook.
// A custom hook is a function whose name starts with "use" and that uses other hooks.
// Any component can call useTheme() to get the theme and the toggle function.
export function useTheme() {
  return useContext(ThemeContext);
}
