import React from "react";
import { useInput } from "../hooks/useInput";

export default function InputExample1() {
  const { value, onChange } = useInput("");

  return (
    <div>
      <input value={value} onChange={onChange} placeholder="Type here..." />
      <p>Value: {value}</p>
    </div>
  );
}
