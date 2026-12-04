"use client";

import { useRef, useState, type ReactNode } from "react";

export function MobileNavigation({ children, label, menu, close }: {
  children: ReactNode; label: string; menu: string; close: string;
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <div className="navigation-shell" onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="portal-navigation"
        aria-label={open ? close : menu} onClick={() => setOpen(!open)}>
        <span className="menu-icon" aria-hidden="true"><span /><span /><span /></span>
      </button>
      <nav id="portal-navigation" className="portal-navigation" aria-label={label} data-expanded={open}
        onClick={event => { if (event.target instanceof Element && event.target.closest("a")) setOpen(false); }}>
        {children}
      </nav>
    </div>
  );
}
