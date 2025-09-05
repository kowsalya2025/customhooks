// components/UseDebounceExample2.jsx
import React, { useState } from "react";
import { useDebounce } from "../hooks/useDebounce";

export default function UseDebounceExample2() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  return (
    <div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." />
      <p>API Call with: {debouncedSearch}</p>
    </div>
  );
}
