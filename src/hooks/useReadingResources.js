import { useCallback, useEffect, useState } from "react";

export function useReadingResources(query, limit = 5) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadTick, setReloadTick] = useState(0);

  const retry = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const trimmed = query.trim() || "computer science";
    const controller = new AbortController();

    const loadResources = async () => {
      setLoading(true);
      setError("");

      try {
        const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(trimmed)}&limit=${limit}&fields=key,title,author_name,first_publish_year,edition_count`;
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Open Library returned status ${response.status}.`);
        }

        const data = await response.json();
        const docs = Array.isArray(data?.docs) ? data.docs : [];
        setItems(docs);
      } catch (err) {
        if (err && err.name === "AbortError") {
          return;
        }
        const message =
          err instanceof Error
            ? err.message
            : "Unable to load reading references from Open Library.";
        setError(message);
        setItems([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadResources();

    return () => {
      controller.abort();
    };
  }, [query, limit, reloadTick]);

  return { items, loading, error, retry };
}
