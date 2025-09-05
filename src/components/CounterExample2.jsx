import React from "react";
import { useCounter } from "../hooks/useCounter";

export default function CounterExample2() {
  const { count, increment, reset } = useCounter(5);
  return (
    <div>
      <h3>Start at 5 → {count}</h3>
      <button onClick={increment}>Add</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
