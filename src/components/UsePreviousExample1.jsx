// components/UsePreviousExample1.jsx
import React, { useState } from "react";
import { usePrevious } from "../hooks/usePrevious";

export default function UsePreviousExample1() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div>
      <p>Now: {count}, Before: {prevCount}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
