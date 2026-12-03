"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Foto } from "@/data/galeri";

export default function GaleriFoto({ foto }: { foto: Foto[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const sentuhX = useRef<number | null>(null);

  const tutup = useCallback(() => setIndex(null), []);
  const berikut = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % foto.length)),
    [foto.length],
  );
  const sebelum = useCallback(
    () =>
      setIndex((i) => (i === null ? i : (i - 1 + foto.length) % foto.length)),
    [foto.length],
  );

  useEffect(() => {
    if (index === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") tutup();
      if (e.key === "ArrowRight") berikut();
      if (e.key === "ArrowLeft") sebelum();
    };
    window.addEventListener("keydown", onKey);

    const overflowLama = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflowLama;
    };
  }, [index, tutup, berikut, sebelum]);

  const onTouchStart = (e: React.TouchEvent) => {
    sentuhX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (sentuhX.current === null) return;
    const selisih = e.changedTouches[0].clientX - sentuhX.current;
    if (Math.abs(selisih) > 50) {
      if (selisih < 0) berikut();
      else sebelum();
    }
    sentuhX.current = null;
  };

  return (
    <>
      <ul className="galeri-grid">
        {foto.map((f, i) => (
          <li key={f.src} className="galeri-item">
            <button
              type="button"
              className="galeri-item__btn"
              onClick={() => setIndex(i)}
              aria-label={`Buka foto: ${f.alt}`}
            >
              <Image
                src={f.src}
                alt={f.alt}
                fill
                sizes="(min-width: 900px) 25vw, (min-width: 560px) 33vw, 50vw"
                className="galeri-item__img"
              />
            </button>
          </li>
        ))}
      </ul>

      {index !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={tutup}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            className="lightbox__btn lightbox__tutup"
            aria-label="Tutup"
            onClick={tutup}
          >
            ✕
          </button>

          <button
            type="button"
            className="lightbox__btn lightbox__prev"
            aria-label="Foto sebelumnya"
            onClick={(e) => {
              e.stopPropagation();
              sebelum();
            }}
          >
            ‹
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="lightbox__img"
            src={foto[index].src}
            alt={foto[index].alt}
            draggable={false}
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            className="lightbox__btn lightbox__next"
            aria-label="Foto berikutnya"
            onClick={(e) => {
              e.stopPropagation();
              berikut();
            }}
          >
            ›
          </button>

          <p className="lightbox__hitung">
            {index + 1} / {foto.length}
          </p>
        </div>
      )}
    </>
  );
}