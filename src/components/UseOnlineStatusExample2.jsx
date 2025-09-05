import React, { useState } from "react";
import { useOnlineStatus } from "../hooks/useOnlineStatus";

export default function UseOnlineStatusExample2() {
  const online = useOnlineStatus();

  return (
    <div>
      <h3>📶 Online Status</h3>
      <p>{online ? "✅ You are online" : "❌ You are offline"}</p>
    </div>
  );
}

