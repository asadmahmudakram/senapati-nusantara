"use client";

import { useEffect, useRef, useState } from "react";

type Item = { slug: string; judul: string };

export default function AlbumDropdown({ albums }: { albums: Item[] }) {
  const [buka, setBuka] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!buka) return;

    const klikLuar = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setBuka(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBuka(false);
    };

    document.addEventListener("mousedown", klikLuar);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", klikLuar);
      document.removeEventListener("keydown", onKey);
    };
  }, [buka]);

  return (
    <div className="album-dd" ref={ref}>
      <button
        type="button"
        className="album-dd__btn"
        aria-haspopup="listbox"
        aria-expanded={buka}
        onClick={() => setBuka((b) => !b)}
      >
        <span>Pilih album</span>
        <svg
          className={`album-dd__ikon${buka ? " is-buka" : ""}`}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {buka && (
        <ul className="album-dd__menu" role="listbox">
          {albums.map((a) => (
            <li key={a.slug} role="option" aria-selected="false">
              <a href={`#${a.slug}`} onClick={() => setBuka(false)}>
                {a.judul}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}