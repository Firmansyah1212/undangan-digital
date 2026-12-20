"use client";
import { useEffect, useState } from "react";

// Navigasi bawah untuk tema Royal Luxury: muncul setelah "Buka Undangan" ditekan.
// Hanya tautan anchor biasa; tidak mengubah data atau fungsi lain.
export default function LuxNav({ items, startOpen = false }) {
  const [open, setOpen] = useState(startOpen);

  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener("inv:open", on);
    return () => window.removeEventListener("inv:open", on);
  }, []);

  return (
    <nav className={`lux-nav${open ? " show" : ""}`} aria-label="Navigasi undangan">
      {items.map((it) => (
        <a key={it.id} href={`#${it.id}`}>{it.label}</a>
      ))}
    </nav>
  );
}
