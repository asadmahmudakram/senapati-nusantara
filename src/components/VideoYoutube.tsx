"use client";

import { useState } from "react";

type Props = { id: string; judul: string };

export default function VideoYoutube({ id, judul }: Props) {
  const [main, setMain] = useState(false);

  return (
    <div className="yt">
      {main ? (
        <iframe
          className="yt__frame"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={judul}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="yt__poster"
          onClick={() => setMain(true)}
          aria-label={`Putar video: ${judul}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            className="yt__thumb"
          />
          <span className="yt__play" aria-hidden="true">
            <svg viewBox="0 0 68 48" width="68" height="48">
              <path
                d="M66.5 7.7a8 8 0 0 0-5.6-5.7C56 .7 34 .7 34 .7S12 .7 7.100 2a8 8 0 0 0-5.600 5.700C.2 12.600.2 24 .2 24s0 11.400 1.300 16.300a8 8 0 0 0 5.600 5.700C12 47.300 34 47.300 34 47.300s22 0 26.900-1.300a8 8 0 0 0 5.600-5.700C67.800 35.400 67.800 24 67.800 24s0-11.400-1.300-16.300z"
                fill="#c4161c"
              />
              <path d="M27 34V14l18 10z" fill="#fff" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}