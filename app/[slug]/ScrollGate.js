"use client";
import { useEffect } from "react";

// Mengunci scroll sampai tamu menekan "Buka Undangan" (event "inv:open").
// Tanpa JavaScript, halaman tetap bisa digulir seperti biasa.
export default function ScrollGate() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    window.scrollTo(0, 0);
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const unlock = () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
      window.removeEventListener("inv:open", unlock);
    };
    window.addEventListener("inv:open", unlock);
    return () => {
      window.removeEventListener("inv:open", unlock);
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
    };
  }, []);

  return null;
}
