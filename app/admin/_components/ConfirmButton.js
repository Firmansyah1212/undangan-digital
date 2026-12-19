"use client";

// Tombol submit yang meminta konfirmasi dulu (untuk aksi hapus).
export default function ConfirmButton({ message, className, children }) {
  return (
    <button
      className={className}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
