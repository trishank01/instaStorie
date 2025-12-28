import { useState, useEffect } from 'react';

const useFetch = (url, options = null) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(url, {
          method: options?.method || 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
          },
          body: options?.body ? JSON.stringify(options.body) : null,
          signal: controller.signal, // Link abort signal
        });

        if (!response.ok) throw new Error(`Error: ${response.status}`);
        
        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err.name === 'AbortError') return; // Ignore expected cleanup
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort(); // Cleanup on unmount or re-run
  }, [url, options]); // No more stringify!

  return { data, loading, error };
};

export default useFetch;