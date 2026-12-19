"use client";
import { useEffect, useState } from "react";

function diff(target) {
  const ms = Math.max(0, new Date(target).getTime() - Date.now());
  const s = Math.floor(ms / 1000);
  return {
    hari: Math.floor(s / 86400),
    jam: Math.floor((s % 86400) / 3600),
    menit: Math.floor((s % 3600) / 60),
    detik: s % 60,
  };
}

export default function Countdown({ target }) {
  const [t, setT] = useState(null); // null dulu supaya tidak hydration mismatch

  useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const items = t ?? { hari: "-", jam: "-", menit: "-", detik: "-" };
  return (
    <div className="countdown">
      {Object.entries(items).map(([label, value]) => (
        <div key={label}>
          <b>{value}</b>
          {label}
        </div>
      ))}
    </div>
  );
}
