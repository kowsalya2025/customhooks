// components/UseMediaQueryExample1.jsx
import React from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function UseMediaQueryExample1() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return <p>{isMobile ? "📱 Mobile View" : "💻 Desktop View"}</p>;
}
