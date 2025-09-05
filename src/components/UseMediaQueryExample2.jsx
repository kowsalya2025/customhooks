// components/UseMediaQueryExample2.jsx
import React from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function UseMediaQueryExample2() {
  const isWide = useMediaQuery("(min-width: 1200px)");
  return <p>{isWide ? "Ultra-Wide Screen 🖥️" : "Normal Screen"}</p>;
}
