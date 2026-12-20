"use client";
import { useEffect, useState } from "react";

// Tirai beludru pembuka untuk tema Royal Velvet. Menahan scroll sampai tamu menekan tombol,
// lalu tirai terbuka, musik mulai diputar (event "inv:open"), dan tirai dilepas dari halaman.
export default function Curtain({ groom, bride, guest }) {
  const [state, setState] = useState("closed"); // closed | opening | gone

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (state === "gone") return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
    };
  }, [state]);

  function open() {
    window.dispatchEvent(new Event("inv:open"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("gone");
      return;
    }
    setState("opening");
    setTimeout(() => setState("gone"), 2300);
  }

  if (state === "gone") return null;

  const initial = (s) => (s || "").trim().charAt(0).toUpperCase();

  return (
    <div className={`curtain${state === "opening" ? " opening" : ""}`} role="dialog" aria-label="Buka undangan">
      <div className="curtain-panel left" />
      <div className="curtain-panel right" />
      <div className="curtain-card">
        <div className="curtain-mono">{initial(groom)} &amp; {initial(bride)}</div>
        <div className="kk">The Wedding Of</div>
        <div className="nm">{groom} &amp; {bride}</div>
        {guest && (
          <p className="to">
            Kepada Yth.
            <strong>{guest}</strong>
          </p>
        )}
        <button className="curtain-btn" onClick={open}>Buka Undangan</button>
      </div>
    </div>
  );
}
