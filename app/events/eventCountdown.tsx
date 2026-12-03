"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const ClockContext = createContext(0);

export function EventClock({ initialTime, children }: { initialTime: number; children: ReactNode }) {
  const [now, setNow] = useState(initialTime);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <ClockContext.Provider value={now}>{children}</ClockContext.Provider>;
}

export function EventCountdown({ start, updating }: { start: number; updating: string }) {
  const seconds = Math.ceil((start - useContext(ClockContext)) / 1000);
  if (seconds <= 0) return <span className="event-countdown">{updating}</span>;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  const remaining = seconds % 60;
  const countdown = [hours, minutes, remaining].map(value => String(value).padStart(2, "0")).join(":");
  return <span className="event-countdown" role="timer">{countdown}</span>;
}
