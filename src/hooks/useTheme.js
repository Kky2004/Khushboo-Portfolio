import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "theme";
const THEME_COLOR = { dark: "#1b2438", light: "#f5f7fb" };

// The initial class is set by an inline script in index.html (no flash),
// so read it back from the DOM. Dark is the default.
const readTheme = () =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

export function useTheme() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", THEME_COLOR[theme]);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage unavailable (private mode) – ignore */
    }
  }, [theme]);

  const toggle = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    []
  );

  return { theme, toggle };
}
