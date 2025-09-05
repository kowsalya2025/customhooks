// components/UsePreviousExample2.jsx
import React, { useState } from "react";
import { usePrevious } from "../hooks/usePrevious";

export default function UsePreviousExample2() {
  const [name, setName] = useState("");
  const prevName = usePrevious(name);

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name" />
      <p>Previous Name: {prevName || "None"}</p>
    </div>
  );
}
