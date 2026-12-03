"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Foto } from "@/data/galeri";

const tambah = (set: Set<string>, nilai: string) => new Set(set).add(nilai);

export default function GaleriFoto({ foto }: { foto: Foto[] }) {
  const [rusak, setRusak] = useState<Set<string>>(new Set());
  const [termuat, setTermuat] = useState<Set<string>>(new Set());
  const [index, setIndex] = useState<number | null>(null);
  const sentuhX = useRef<number | null>(null);

  const tampil = foto.filter((f) => !rusak.has(f.src));
  const total = tampil.length;

  const tutup = useCallback(() => setIndex(null), []);
  const berikut = useCallback(
    () => setIndex((i) => (i === null || total === 0 ? i : (i + 1) % total)),
    [total],
  );
  const sebelum = useCallback(
    () =>
      setIndex((i) =>
        i === null || total === 0 ? i : (i - 1 + total) % total,
      ),
    [total],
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

  if (total === 0) {
    return <p className="galeri-kosong">Foto album ini segera hadir.</p>;
  }

  const aktif = index !== null ? tampil[index] : null;

  return (
    <>
      <ul className="galeri-grid">
        {tampil.map((f, i) => (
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
                className={`galeri-item__img${
                  termuat.has(f.src) ? " is-loaded" : ""
                }`}
                onLoad={() => setTermuat((s) => tambah(s, f.src))}
                onError={() => setRusak((s) => tambah(s, f.src))}
              />
              <span className="galeri-item__cap">
                <span>Foto {i + 1}</span>
                <span aria-hidden="true">⤢</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {aktif && index !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={aktif.alt}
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

          {total > 1 && (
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
          )}

          <figure className="lightbox__fig" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={aktif.src}
              className="lightbox__img"
              src={aktif.src}
              alt={aktif.alt}
              draggable={false}
            />
            <figcaption className="lightbox__ket">
              <span>{aktif.alt}</span>
              <span>
                {index + 1} / {total}
              </span>
            </figcaption>
          </figure>

          {total > 1 && (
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
          )}
        </div>
      )}
    </>
  );
}