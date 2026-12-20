"use client";
import { useMemo, useState } from "react";
import ThemeCard from "@/app/_components/ThemeCard";

const ALL = "Semua";
const TIER = { hemat: "Normal", premium: "Premium" };

export default function Catalog({ themes, demoSlug }) {
  const [tag, setTag] = useState(ALL);
  const [q, setQ] = useState("");

  const tagsOf = (t) => [TIER[t.tier], ...t.tags];

  const tags = useMemo(
    () => [ALL, "Premium", "Normal", ...Array.from(new Set(themes.flatMap((t) => t.tags)))],
    [themes]
  );

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return themes
      .filter(
        (t) =>
          (tag === ALL || tagsOf(t).includes(tag)) &&
          (!needle || `${t.name} ${t.desc} ${tagsOf(t).join(" ")}`.toLowerCase().includes(needle))
      )
      .sort((a, b) => (a.tier === b.tier ? 0 : a.tier === "premium" ? -1 : 1)); // Premium tampil lebih dulu
  }, [themes, tag, q]);

  return (
    <>
      <div className="ld-chips">
        {tags.map((t) => (
          <button
            key={t}
            className={`ld-chip${tag === t ? " on" : ""}${t === "Premium" ? " prem" : ""}`}
            onClick={() => setTag(t)}
          >
            {t === "Premium" ? "★ Premium" : t}
          </button>
        ))}
      </div>
      <div className="ld-search">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari desain: vintage, minimalis..."
          aria-label="Cari desain"
        />
      </div>

      {shown.length === 0 ? (
        <p className="ld-empty">Tidak ada desain yang cocok. Coba kata kunci lain.</p>
      ) : (
        <div className="ld-theme-grid">
          {shown.map((t) => (
            <ThemeCard key={t.id} theme={t} demoSlug={demoSlug} />
          ))}
        </div>
      )}
    </>
  );
}
