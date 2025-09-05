// components/UseDebounceExample1.jsx
import React, { useState } from "react";
import { useDebounce } from "../hooks/useDebounce";

export default function UseDebounceExample1() {
  const [text, setText] = useState("");
  const debouncedText = useDebounce(text, 1000);

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type slowly..." />
      <p>Debounced: {debouncedText}</p>
    </div>
  );
}
