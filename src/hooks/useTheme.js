import { useState, useEffect } from "react";

export function useTheme(initial = "light") {
  const [theme, setTheme] = useState(initial);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  return { theme, toggleTheme };
}
