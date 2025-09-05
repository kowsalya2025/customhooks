// components/UseClipboardExample1.jsx
import React from "react";
import { useClipboard } from "../hooks/useClipboard";

export default function UseClipboardExample1() {
  const { copy } = useClipboard();

  return (
    <button onClick={() => copy("Hello World")}>
      Copy "Hello World"
    </button>
  );
}
