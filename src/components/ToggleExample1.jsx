import React from "react";
import { useToggle } from "../hooks/useToggle";

export default function ToggleExample1() {
  const [isVisible, toggle] = useToggle(false);
  return (
    <div>
      <button onClick={toggle}>Toggle Text</button>
      {isVisible && <p>Hello 👋</p>}
    </div>
  );
}
