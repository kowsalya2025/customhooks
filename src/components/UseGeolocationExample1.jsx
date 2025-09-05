// components/UseGeolocationExample1.jsx
import React from "react";
import { useGeolocation } from "../hooks/useGeolocation";

export default function UseGeolocationExample1() {
  const { latitude, longitude, error } = useGeolocation();

  return (
    <div>
      {error ? <p>Error: {error}</p> : <p>Lat: {latitude}, Lon: {longitude}</p>}
    </div>
  );
}
