// components/UseOnlineStatusExample1.jsx
import React from "react";
import { useOnlineStatus } from "../hooks/useOnlineStatus";

export default function UseOnlineStatusExample1() {
  const isOnline = useOnlineStatus();
  return <p>Status: {isOnline ? "🟢 Online" : "🔴 Offline"}</p>;
}
