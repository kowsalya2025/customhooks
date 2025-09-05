// components/UseHoverExample2.jsx
import React from "react";
import { useHover } from "../hooks/useHover";

export default function UseHoverExample2() {
  const [hover, ref] = useHover();
  return (
    <button ref={ref} style={{ background: hover ? "orange" : "blue", color: "white" }}>
      {hover ? "Release me" : "Hover me"}
    </button>
  );
}
