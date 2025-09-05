import { useState, useEffect } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancel = false;
    setLoading(true);

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Network error");
        return res.json();
      })
      .then((json) => !cancel && setData(json))
      .catch((err) => !cancel && setError(err.message))
      .finally(() => !cancel && setLoading(false));

    return () => { cancel = true; };
  }, [url]);

  return { data, loading, error };
}
