import React from "react";
import { useTheme } from "../hooks/useTheme";

export default function UseThemeExample2() {
  const { theme, setTheme } = useTheme("dark");

  return (
    <div>
      <h3>🎨 Theme Example</h3>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        Toggle Theme
      </button>
    </div>
  );
}
