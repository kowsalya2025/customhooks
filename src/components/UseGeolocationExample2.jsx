import React, { useState } from "react";
import { useGeolocation } from "../hooks/useGeolocation";

export default function UseGeolocationExample2() {
  const { latitude, longitude } = useGeolocation();

  return (
    <div>
      <h3>🌍 Location Tracker</h3>
      {latitude ? (
        <p>Lat: {latitude} | Lon: {longitude}</p>
      ) : (
        <p>Getting location...</p>
      )}
    </div>
  );
}

