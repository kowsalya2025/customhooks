// components/UseThemeExample1.jsx
import React from "react";
import { useTheme } from "../hooks/useTheme";

export default function UseThemeExample1() {
  const { theme, toggleTheme } = useTheme("light");
  return (
    <div>
      <p>Current Theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}
