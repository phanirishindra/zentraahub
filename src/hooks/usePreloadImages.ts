import { useEffect, useState } from "react";

export const usePreloadImages = (sources: string[], maxWaitMs = 500) => {
  const [ready, setReady] = useState(sources.length === 0);

  useEffect(() => {
    if (sources.length === 0) {
      setReady(true);
      return;
    }

    let completed = 0;
    let cancelled = false;

    const finish = () => {
      completed += 1;
      if (!cancelled && completed >= sources.length) {
        setReady(true);
      }
    };

    sources.forEach((source) => {
      const image = new Image();
      image.decoding = "async";
      image.onload = finish;
      image.onerror = finish;
      image.src = source;
    });

    const timeout = window.setTimeout(() => {
      if (!cancelled) setReady(true);
    }, maxWaitMs);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [sources, maxWaitMs]);

  return ready;
};
