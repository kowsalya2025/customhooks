// components/UseTitleExample1.jsx
import React from "react";
import { useTitle } from "../hooks/useTitle";

export default function UseTitleExample1() {
  useTitle("Home Page 🏠");
  return <p>Check the browser tab → "Home Page 🏠"</p>;
}
