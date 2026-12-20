"use client";

// Tombol "Buka Undangan": memutar musik (lewat event) dan menggulung ke isi undangan.
export default function OpenButton({ target = "isi" }) {
  return (
    <button
      className="btn open-btn"
      onClick={() => {
        window.dispatchEvent(new Event("inv:open"));
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      Buka Undangan
    </button>
  );
}
