import type { Metadata } from "next";
import Link from "next/link";
import { albums } from "@/data/galeri";
import GaleriFoto from "@/components/GaleriFoto";

export const metadata: Metadata = {
  title: "Galeri Foto",
  description:
    "Dokumentasi foto kegiatan Senapati Nusantara: kongres, pagelaran, dan bursa tosan aji.",
  alternates: { canonical: "/galeri/foto" },
};

export default function GaleriFotoPage() {
  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/">Beranda</Link>
          </li>
          <li>Galeri</li>
          <li aria-current="page">Foto</li>
        </ol>
      </nav>

      <header className="page__header">
        <p className="page__kicker">Galeri</p>
        <h1 className="page__title">Galeri Foto</h1>
      </header>

      {albums.length > 1 && (
        <nav className="galeri-chips" aria-label="Lompat ke album">
          {albums.map((album) => (
            <a key={album.slug} href={`#${album.slug}`}>
              {album.judul}
            </a>
          ))}
        </nav>
      )}

      {albums.map((album) => (
        <section key={album.slug} id={album.slug} className="galeri-album">
          <div className="section-head">
            <h2>{album.judul}</h2>
          </div>
          {album.keterangan && (
            <p className="galeri-album__ket">{album.keterangan}</p>
          )}

          <GaleriFoto foto={album.foto} />
        </section>
      ))}
    </div>
  );
}