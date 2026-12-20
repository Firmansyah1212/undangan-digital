"use client";
import { useEffect, useRef, useState } from "react";

// Browser memblokir autoplay, jadi musik dimulai saat tamu menekan tombol musik
// atau tombol "Buka Undangan" (yang mengirim event "inv:open").
export default function MusicPlayer({ src }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  async function play() {
    const el = ref.current;
    if (!el || !el.paused) return;
    try {
      await el.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }

  useEffect(() => {
    const onOpen = () => play();
    window.addEventListener("inv:open", onOpen);
    return () => window.removeEventListener("inv:open", onOpen);
  }, []);

  function toggle() {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      play();
    } else {
      el.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <audio ref={ref} src={src} loop preload="none" />
      <button
        className={`music${playing ? " playing" : ""}`}
        onClick={toggle}
        aria-label={playing ? "Jeda musik" : "Putar musik"}
      >
        {playing ? "❚❚" : "♪"}
      </button>
    </>
  );
}
