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
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    const els = document.querySelectorAll(
      ".wrap section:not(.cover) > *, .wrap .gallery > *, .wrap .wishes > *"
    );
    els.forEach((el, i) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      el.classList.add("reveal");
      if (el.parentElement && el.parentElement.classList.contains("gallery")) {
        el.style.transitionDelay = `${(i % 4) * 90}ms`;
      }
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  return null;
}
