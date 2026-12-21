"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Galeri carousel bergaya majalah pernikahan untuk tema White Classic.
// - Slider horizontal otomatis (coverflow), efek slide + parallax halus pada foto
// - Bentuk bingkai bergantian: arch, portrait, oval, editorial
// - Tombol kiri/kanan, indikator posisi, geser jari (swipe) / drag mouse
// - Klik foto tengah -> lightbox layar penuh (zoom halus, swipe, prev/next, nomor foto)
// - Autoplay berhenti saat lightbox terbuka / disentuh / tab tidak aktif / di luar layar,
//   dan tidak berjalan sama sekali bila perangkat meminta prefers-reduced-motion.
const SHAPES = ["portrait", "oval", "arch", "landscape"];
const INTERVAL = 4300;
const CLOSE_MS = 260;

export default function WhiteCarousel({ photos }) {
  const total = photos.length;
  const [idx, setIdx] = useState(0);
  const [lb, setLb] = useState(null); // indeks foto di lightbox
  const [closing, setClosing] = useState(false);
  const [hold, setHold] = useState(false); // disentuh / di-hover
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const root = useRef(null);
  const drag = useRef({ x: 0, active: false, moved: false });
  const lbTouch = useRef(null);

  const go = useCallback((d) => setIdx((i) => (i + d + total) % total), [total]);

  // preferensi gerak, visibilitas tab, dan posisi di layar
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const upd = () => setReduced(mq.matches);
    upd();
    mq.addEventListener?.("change", upd);
    const vis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", vis);
    let io;
    if (root.current && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
      io.observe(root.current);
    }
    return () => {
      mq.removeEventListener?.("change", upd);
      document.removeEventListener("visibilitychange", vis);
      io?.disconnect();
    };
  }, []);

  const playing = total > 1 && !reduced && visible && inView && lb === null && !hold;
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => go(1), INTERVAL);
    return () => clearInterval(t);
  }, [playing, go]);

  // ---------- lightbox ----------
  const openLb = (i) => { setClosing(false); setLb(i); };
  const closeLb = useCallback(() => {
    setClosing(true);
    setTimeout(() => { setLb(null); setClosing(false); }, CLOSE_MS);
  }, []);
  const lbStep = useCallback((d) => setLb((i) => (i === null ? i : (i + d + total) % total)), [total]);

  useEffect(() => {
    if (lb === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLb();
      else if (e.key === "ArrowLeft") lbStep(-1);
      else if (e.key === "ArrowRight") lbStep(1);
    };
    document.addEventListener("keydown", onKey);
    const html = document.documentElement;
    const oldH = html.style.overflow;
    const oldB = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = oldH;
      document.body.style.overflow = oldB;
    };
  }, [lb !== null, closeLb, lbStep]); // eslint-disable-line react-hooks/exhaustive-deps

  // sinkronkan slider dengan foto terakhir yang dilihat di lightbox
  useEffect(() => { if (lb !== null) setIdx(lb); }, [lb]);

  // ---------- gestur slider ----------
  const onDown = (e) => {
    drag.current = { x: e.clientX, active: true, moved: false };
    setHold(true);
  };
  const onMove = (e) => {
    const d = drag.current;
    if (d.active && Math.abs(e.clientX - d.x) > 8) d.moved = true;
  };
  const onUp = (e) => {
    const d = drag.current;
    if (d.active) {
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    }
    drag.current.active = false;
    setTimeout(() => { drag.current.moved = false; }, 0); // setelah event click selesai
    setTimeout(() => setHold(false), 1500); // jeda singkat sebelum autoplay lanjut
  };
  const onCancel = () => { drag.current.active = false; setHold(false); };

  const half = Math.floor(total / 2);
  const offsetOf = (i) => {
    if (total <= 2) return i - idx;
    return ((i - idx + total + half) % total) - half;
  };

  if (!total) return null;

  return (
    <div className="wcc" ref={root} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div
        className="wcc-stage"
        role="group"
        aria-roledescription="carousel"
        aria-label="Galeri foto"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onCancel}
      >
        {photos.map((p, i) => {
          const o = offsetOf(i);
          const a = Math.abs(o);
          const near = a <= 1;
          return (
            <button
              key={p.id}
              type="button"
              className={`wcc-slide ${SHAPES[i % SHAPES.length]}${o === 0 ? " is-active" : ""}`}
              style={{ "--o": o, "--a": a, zIndex: 10 - a, opacity: near ? 1 - a * 0.38 : 0, pointerEvents: near ? "auto" : "none" }}
              aria-hidden={!near}
              tabIndex={near ? 0 : -1}
              aria-label={o === 0 ? `Buka foto ${i + 1} dari ${total}` : `Lihat foto ${i + 1} dari ${total}`}
              onClick={() => {
                if (drag.current.moved) return;
                o === 0 ? openLb(i) : setIdx(i);
              }}
            >
              <span className="wcc-frame">
                <span className="wcc-in">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.photo_url} alt={`Foto galeri ${i + 1}`} loading={i < 3 ? "eager" : "lazy"} draggable="false" />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {total > 1 && (
        <div className="wcc-nav">
          <button type="button" className="wcc-arrow" onClick={() => go(-1)} aria-label="Foto sebelumnya">‹</button>
          {total <= 10 ? (
            <div className="wcc-dots" role="tablist" aria-label="Posisi foto">
              {photos.map((p, i) => (
                <button key={p.id} type="button" role="tab" aria-selected={i === idx} aria-label={`Foto ${i + 1}`} className={i === idx ? "on" : ""} onClick={() => setIdx(i)} />
              ))}
            </div>
          ) : (
            <div className="wcc-count">{idx + 1} / {total}</div>
          )}
          <button type="button" className="wcc-arrow" onClick={() => go(1)} aria-label="Foto berikutnya">›</button>
        </div>
      )}

      {lb !== null &&
        createPortal(
          <div
            className={`wcl${closing ? " out" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label="Foto layar penuh"
            onClick={closeLb}
            onTouchStart={(e) => (lbTouch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (lbTouch.current === null) return;
              const dx = e.changedTouches[0].clientX - lbTouch.current;
              lbTouch.current = null;
              if (Math.abs(dx) > 50) lbStep(dx > 0 ? -1 : 1);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={lb} className="wcl-img" src={photos[lb].photo_url} alt={`Foto galeri ${lb + 1}`} onClick={(e) => e.stopPropagation()} />
            <button type="button" className="wcl-btn wcl-close" onClick={(e) => { e.stopPropagation(); closeLb(); }} aria-label="Tutup">✕</button>
            {total > 1 && (
              <>
                <button type="button" className="wcl-btn wcl-prev" onClick={(e) => { e.stopPropagation(); lbStep(-1); }} aria-label="Foto sebelumnya">‹</button>
                <button type="button" className="wcl-btn wcl-next" onClick={(e) => { e.stopPropagation(); lbStep(1); }} aria-label="Foto berikutnya">›</button>
              </>
            )}
            <div className="wcl-count">{lb + 1} / {total}</div>
          </div>,
          document.body
        )}
    </div>
  );
}
