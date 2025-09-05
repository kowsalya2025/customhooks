import { useState, useEffect } from "react";

export function useGeolocation() {
  const [location, setLocation] = useState({
    latitude: null,
    longitude: null,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation((prev) => ({ ...prev, error: "Geolocation not supported" }));
      return;
    }

    const success = (pos) => {
      setLocation({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        error: null,
      });
    };

    const error = () => {
      setLocation((prev) => ({ ...prev, error: "Permission denied" }));
    };

    navigator.geolocation.getCurrentPosition(success, error);
  }, []);

  return location;
}
