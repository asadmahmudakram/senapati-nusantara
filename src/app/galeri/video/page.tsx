import type { Metadata } from "next";
import Link from "next/link";
import { channelYoutube, videos } from "@/data/galeri";
import VideoYoutube from "@/components/VideoYoutube";

export const metadata: Metadata = {
  title: "Video Senapati Nusantara",
  description:
    "Kumpulan video kegiatan Senapati Nusantara di kanal YouTube resmi.",
  alternates: { canonical: "/galeri/video" },
};

export default function GaleriVideoPage() {
  return (
    <div className="container page">
      <header className="page__header">
        <p className="page__kicker">Galeri</p>
        <h1 className="page__title">Video Senapati Nusantara</h1>
      </header>

      {videos.length === 0 ? (
        <div className="empty">
          <p>
            Video akan segera ditambahkan. Sementara itu, tonton di kanal
            YouTube kami.
          </p>
          <a
            className="btn"
            href={channelYoutube}
            target="_blank"
            rel="noopener noreferrer"
          >
            Buka kanal YouTube
          </a>
        </div>
      ) : (
        <>
          <ul className="video-grid">
            {videos.map((video) => (
              <li key={video.id} className="video-card">
                <div className="video-frame">
                  <VideoYoutube id={video.id} judul={video.judul} />
                </div>
                <h2 className="video-card__title">{video.judul}</h2>
              </li>
            ))}
          </ul>
          <p className="video-more">
            <a
              className="btn btn-ghost"
              href={channelYoutube}
              target="_blank"
              rel="noopener noreferrer"
            >
              Lihat semua di YouTube
            </a>
          </p>
        </>
      )}
    </div>
  );
}
