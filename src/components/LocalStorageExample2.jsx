import React from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function LocalStorageExample2() {
  const [name, setName] = useLocalStorage("username", "");

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <p>Stored Name: {name}</p>
    </div>
  );
}
