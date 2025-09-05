import React from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function LocalStorageExample1() {
  const [theme, setTheme] = useLocalStorage("theme", "light");

  return (
    <div>
      <h3>Theme: {theme}</h3>
      <button onClick={() => setTheme("light")}>Light</button>
      <button onClick={() => setTheme("dark")}>Dark</button>
    </div>
  );
}
