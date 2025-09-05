// components/UseHoverExample1.jsx
import React from "react";
import { useHover } from "../hooks/useHover";

export default function UseHoverExample1() {
  const [isHovered, ref] = useHover();
  return <div ref={ref} style={{ padding: "20px", background: isHovered ? "lightgreen" : "lightgray" }}>
    {isHovered ? "Hovered!" : "Hover over me"}
  </div>;
}
