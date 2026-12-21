"use client";
import { useEffect } from "react";

// Parallax ringan untuk ornamen bunga: elemen ber-atribut data-par="<faktor>" bergeser vertikal
// mengikuti scroll (lewat properti CSS translate). Hanya elemen yang terlihat yang dihitung.
export default function FloralParallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll("[data-par]"));
    if (!els.length) return;
    const live = new Set();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? live.add(e.target) : live.delete(e.target)));
      tick();
    }, { rootMargin: "120px" });
    els.forEach((el) => io.observe(el));
    let raf = 0;
    function paint() {
      raf = 0;
      const vh = window.innerHeight;
      live.forEach((el) => {
        const r = el.getBoundingClientRect();
        const k = parseFloat(el.dataset.par) || 0.05;
        const d = (r.top + r.height / 2 - vh / 2) * k; // jarak dari tengah layar
        el.style.setProperty("--py", `${Math.max(-40, Math.min(40, d)).toFixed(1)}px`);
      });
    }
    function tick() { if (!raf) raf = requestAnimationFrame(paint); }
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    return () => {
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
