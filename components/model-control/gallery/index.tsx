import Image from "next/image";
import { useCallback, useState } from "react";
import Film from "../film";
import type { Lang } from "../types";
import PhotoView from "../zones/photo";
import { GALLERY_T, OVERVIEW, PHOTOS, VIDEO_COVER, VIDEO_TIME, type GalleryView } from "./data";
import "./gallery.css";

type GalleryProps = {
  lang: Lang;
  view: GalleryView;
  onView: (view: GalleryView) => void;
};

/* 06 — Thư viện: lưới ảnh và video giới thiệu. Bấm ảnh để xem lớn, bấm ô video để mở phim */
export default function Gallery({ lang, view, onView }: GalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const t = GALLERY_T[lang];

  if (view === "video") return <Film lang={lang} onClose={() => onView("photos")} />;

  return (
    <>
      <section className="gallery">
        <button type="button" className="gallery-item video" onClick={() => onView("video")}>
          <Image src={VIDEO_COVER} alt="" fill sizes="45vw" />
          <i>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M6 3.5v17L21 12z" />
            </svg>
          </i>
          <span>
            {t.video} · {VIDEO_TIME}
          </span>
        </button>

        {PHOTOS.map((p, i) => (
          <button key={p.name} type="button" className="gallery-item" onClick={() => setIndex(i)}>
            <Image src={p.tile} alt="" fill sizes="(max-width: 1100px) 50vw, 22vw" />
            <span>{p.name}</span>
          </button>
        ))}
      </section>

      {index !== null && (
        <PhotoView
          lang={lang}
          caption={PHOTOS[index]?.name ?? t.overview}
          photos={[...PHOTOS.map((p) => p.full ?? p.tile), OVERVIEW]}
          index={index}
          onIndex={setIndex}
          onClose={close}
        />
      )}
    </>
  );
}
