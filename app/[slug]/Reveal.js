"use client";
import { useEffect } from "react";

// Memunculkan elemen secara halus saat di-scroll. Elemen yang sudah terlihat saat halaman
// dibuka tidak disembunyikan, jadi tidak ada kedipan. Tanpa JavaScript, semua konten tetap terlihat.
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    const els = document.querySelectorAll(
      ".wrap section:not(.cover) > *, .wrap .gallery > *, .wrap .wishes > *"
    );
    const vary = !!document.querySelector(".wrap.fx-vary");
    const MOVES = [
      "translateX(-56px)",
      "translateX(56px)",
      "scale(0.7)",
      "translateY(44px) rotate(-4deg)",
      "perspective(600px) rotateX(60deg) translateY(24px)",
      "translateX(-36px) skewX(10deg)",
    ];
    const sections = Array.from(document.querySelectorAll(".wrap section"));
    const seen = new Map(); // urutan anak per induk -> jeda bertahap
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      const parent = el.parentElement;
      const n = seen.get(parent) ?? 0;
      seen.set(parent, n + 1);
      el.classList.add("reveal");
      if (vary) {
        const si = Math.max(0, sections.indexOf(el.closest("section")));
        el.style.setProperty("--reveal-t", MOVES[si % MOVES.length]);
        el.dataset.fx = String(si % 5);
      }
      const step = parent && parent.classList.contains("gallery") ? 110 : 90;
      el.style.transitionDelay = `${Math.min(n, 6) * step}ms`;
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  return null;
}
