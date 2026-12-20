"use client";
import { useEffect, useState } from "react";

// Amplop pembuka untuk tema Wax Envelope. Menahan scroll sampai tamu menekan segel/tombol:
// kutup amplop terbuka, surat naik, musik mulai (event "inv:open"), lalu lapisan memudar.
export default function Envelope({ groom, bride, guest }) {
  const [state, setState] = useState("closed"); // closed | opening | fade | gone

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
    if (state !== "closed") return;
    window.dispatchEvent(new Event("inv:open"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("gone");
      return;
    }
    setState("opening");
    setTimeout(() => setState("fade"), 2100);
    setTimeout(() => setState("gone"), 3100);
  }

  if (state === "gone") return null;

  const initial = (s) => (s || "").trim().charAt(0).toUpperCase();
  const cls = `env-ov${state === "opening" || state === "fade" ? " opening" : ""}${state === "fade" ? " fade" : ""}`;

  return (
    <div className={cls} role="dialog" aria-label="Buka undangan">
      <div className="env-title">The Wedding Of</div>
      <div className="env-stage">
        <div className="env-back" />
        <div className="env-letter">
          <span className="k">Undangan Pernikahan</span>
          <span className="n">{groom} &amp; {bride}</span>
        </div>
        <div className="env-front" />
        <div className="env-flap" />
        <button className="env-seal" onClick={open} aria-label="Buka amplop">
          {initial(groom)}&amp;{initial(bride)}
        </button>
      </div>
      {guest && (
        <p className="env-guest">
          Kepada Yth.
          <strong>{guest}</strong>
        </p>
      )}
      <button className="env-open" onClick={open}>Buka Undangan</button>
    </div>
  );
}
