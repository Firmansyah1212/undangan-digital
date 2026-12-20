"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Galeri foto: klik untuk membuka layar penuh (lightbox).
// Navigasi: tombol panah, geser jari (swipe), atau tombol keyboard. Esc / klik latar untuk menutup.
export default function Gallery({ photos }) {
  const [idx, setIdx] = useState(null);
  const touchX = useRef(null);
  const open = idx !== null;
  const total = photos.length;

  const close = useCallback(() => setIdx(null), []);
  const prev = useCallback(() => setIdx((i) => (i + total - 1) % total), [total]);
  const next = useCallback(() => setIdx((i) => (i + 1) % total), [total]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // cegah halaman di belakang ikut bergulir
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = old;
    };
  }, [open, close, prev, next]);

  function onTouchEnd(e) {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
  }

  return (
    <>
      <div className="gallery">
        {photos.map((p, i) => (
          <button key={p.id} type="button" onClick={() => setIdx(i)} aria-label={`Buka foto ${i + 1} dari ${total}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.photo_url} alt={`Foto galeri ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>

      {open &&
        createPortal(
          <div
            className="lb"
            role="dialog"
            aria-modal="true"
            aria-label="Galeri foto"
            onClick={close}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={onTouchEnd}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={idx}
              src={photos[idx].photo_url}
              alt={`Foto galeri ${idx + 1}`}
              onClick={(e) => e.stopPropagation()}
            />
            <button className="lb-btn lb-close" onClick={close} aria-label="Tutup">✕</button>
            {total > 1 && (
              <>
                <button
                  className="lb-btn lb-prev"
                  onClick={(e) => { e.stopPropagation(); prev(); }}
                  aria-label="Foto sebelumnya"
                >
                  ‹
                </button>
                <button
                  className="lb-btn lb-next"
                  onClick={(e) => { e.stopPropagation(); next(); }}
                  aria-label="Foto berikutnya"
                >
                  ›
                </button>
              </>
            )}
            <div className="lb-count">{idx + 1} / {total}</div>
          </div>,
          document.body
        )}
    </>
  );
}
