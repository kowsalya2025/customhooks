import React from "react";
import { useInput } from "../hooks/useInput";

export default function InputExample2() {
  const { value, onChange, reset } = useInput("");

  return (
    <div>
      <input value={value} onChange={onChange} placeholder="Enter something" />
      <button onClick={reset}>Clear</button>
      <p>Typed: {value}</p>
    </div>
  );
}
