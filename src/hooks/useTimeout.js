import { useEffect } from "react";

export function useTimeout(callback, delay) {
  useEffect(() => {
    if (!delay && delay !== 0) return;
    const timer = setTimeout(callback, delay);
    return () => clearTimeout(timer);
  }, [callback, delay]);
}
