import type { Metadata } from "next";
import Link from "next/link";
import { albums } from "@/data/galeri";
import GaleriFoto from "@/components/GaleriFoto";
import AlbumDropdown from "@/components/AlbumDropdown";

export const metadata: Metadata = {
  title: "Galeri Foto",
  description:
    "Dokumentasi foto kegiatan Senapati Nusantara: kongres, pagelaran, dan bursa tosan aji.",
  alternates: { canonical: "/galeri/foto" },
};

export default function GaleriFotoPage() {
  return (
    <div className="container page page--galeri">
      <header className="page__header">
        <p className="page__kicker">Galeri</p>
        <div className="galeri-head">
          <h1 className="page__title">Galeri Foto</h1>
          {albums.length > 1 && (
            <AlbumDropdown
              albums={albums.map(({ slug, judul }) => ({ slug, judul }))}
            />
          )}
        </div>
      </header>

      {albums.map((album) => (
        <section key={album.slug} id={album.slug} className="galeri-album">
          <div className="section-head">
            <h2>{album.judul}</h2>
            <span className="galeri-album__jumlah">
              {album.foto.length} foto
            </span>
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
