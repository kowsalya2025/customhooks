// CounterExample1.jsx
import React from "react";
import { useCounter } from "../hooks/useCounter";

export default function CounterExample1() {
  const { count, increment, decrement } = useCounter(0);
  return (
    <div>
      <h3>Count: {count}</h3>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}


