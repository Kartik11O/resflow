"use client";

import { useEffect, useState } from "react";
import { usePerformance } from "@/components/providers/performance-provider";
import { NothinLoader } from "@/components/home/nothin-loader";

const STORAGE_KEY = "portfolio-loader-seen";

export function LoaderGate({ children }: { children: React.ReactNode }) {
  const { isLowEnd, ready: perfReady } = usePerformance();
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!perfReady) return;

    if (isLowEnd) {
      setLoading(false);
      setReady(true);
      return;
    }

    const seen = sessionStorage.getItem(STORAGE_KEY);
    setLoading(!seen);
    setReady(true);
  }, [isLowEnd, perfReady]);

  const handleComplete = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setLoading(false);
  };

  if (!ready) return null;

  return (
    <>
      {loading && <NothinLoader onComplete={handleComplete} />}
      {children}
    </>
  );
}
