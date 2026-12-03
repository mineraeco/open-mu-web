"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function RefreshServerData({ interval = 60_000 }: { interval?: number }) {
  const router = useRouter();
  useEffect(() => {
    const refresh = window.setInterval(() => {
      if (!document.hidden) router.refresh();
    }, interval);
    return () => window.clearInterval(refresh);
  }, [interval, router]);
  return null;
}
