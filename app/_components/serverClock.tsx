"use client";

import { useEffect, useState } from "react";

export function ServerClock({ zone, initialTime, label }: { zone: string; initialTime: number; label: string }) {
  const [now, setNow] = useState(initialTime);
  useEffect(() => {
    const started = performance.now();
    const tick = () => setNow(initialTime + performance.now() - started);
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [initialTime]);

  const local = new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  return <div className="server-clock"><span>{label}</span><time dateTime={new Date(now).toISOString()}>{local.format(now)}</time></div>;
}
