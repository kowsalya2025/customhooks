import React from "react";
import { useToggle } from "../hooks/useToggle";

export default function ToggleExample2() {
  const [dark, toggle] = useToggle(false);
  return (
    <div style={{
      background: dark ? "#222" : "#fff",
      color: dark ? "#fff" : "#000",
      padding: "20px"
    }}>
      <h3>{dark ? "Dark Mode 🌙" : "Light Mode ☀️"}</h3>
      <button onClick={toggle}>Switch</button>
    </div>
  );
}
