"use client";
import { useRef, useState } from "react";

// Browser memblokir autoplay, jadi musik dimulai saat tamu menekan tombol.
export default function MusicPlayer({ src }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  async function toggle() {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      try {
        await el.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      el.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <audio ref={ref} src={src} loop preload="none" />
      <button className="music" onClick={toggle} aria-label={playing ? "Jeda musik" : "Putar musik"}>
        {playing ? "❚❚" : "♪"}
      </button>
    </>
  );
}
