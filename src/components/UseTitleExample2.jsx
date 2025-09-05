// components/UseTitleExample2.jsx
import React, { useState } from "react";
import { useTitle } from "../hooks/useTitle";

export default function UseTitleExample2() {
  const [count, setCount] = useState(0);
  useTitle(`Clicked ${count} times`);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Click {count}</button>
    </div>
  );
}
