"use client";
import { useState } from "react";

// Tombol salin nomor rekening.
export default function CopyButton({ text, label = "Salin", className = "efr-copy" }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      /* clipboard tidak tersedia: abaikan */
    }
  }
  return (
    <button type="button" className={className} onClick={copy}>
      {done ? "Tersalin ✓" : label}
    </button>
  );
}
