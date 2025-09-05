// components/UseClipboardExample2.jsx
import React, { useState } from "react";
import { useClipboard } from "../hooks/useClipboard";

export default function UseClipboardExample2() {
  const { copy } = useClipboard();
  const [text, setText] = useState("");

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text" />
      <button onClick={() => copy(text)}>Copy Input</button>
    </div>
  );
}
