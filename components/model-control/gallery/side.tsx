import type { Lang } from "../types";
import { GALLERY_T, PHOTO_COUNT, type GalleryView } from "./data";

type GallerySideProps = {
  lang: Lang;
  view: GalleryView;
  onView: (view: GalleryView) => void;
};

/* Hai mục của Thư viện trong cột menu */
export default function GallerySide({ lang, view, onView }: GallerySideProps) {
  const t = GALLERY_T[lang];
  const items = [
    { id: "photos", note: String(PHOTO_COUNT) },
    { id: "video", note: "MP4" },
  ] as const;

  return (
    <div className="mc-sub zones-side">
      <h5>{t.title}</h5>
      {items.map(({ id, note }) => (
        <div key={id} className={`zones-item${view === id ? " cur open" : ""}`}>
          <div className="zones-row">
            <button type="button" aria-current={view === id ? "true" : undefined} onClick={() => onView(id)}>
              <i />
              {t[id]}
              <small>{note}</small>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
