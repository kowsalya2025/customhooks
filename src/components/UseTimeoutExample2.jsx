// components/UseTimeoutExample2.jsx
import React, { useState } from "react";
import { useTimeout } from "../hooks/useTimeout";

export default function UseTimeoutExample2() {
  const [visible, setVisible] = useState(true);
  useTimeout(() => setVisible(false), 5000);
  return <p>{visible ? "Visible for 5s" : "Hidden now ❌"}</p>;
}
