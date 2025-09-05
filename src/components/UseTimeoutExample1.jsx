// components/UseTimeoutExample1.jsx
import React, { useState } from "react";
import { useTimeout } from "../hooks/useTimeout";

export default function UseTimeoutExample1() {
  const [message, setMessage] = useState("Waiting...");
  useTimeout(() => setMessage("⏳ Timeout finished!"), 3000);
  return <p>{message}</p>;
}
