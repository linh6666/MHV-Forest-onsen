import Image from "next/image";
import { useCallback, useState, type ReactNode } from "react";
import type { Lang } from "../../types";
import { MAP_VIEW } from "../data";
import PhotoView from "../photo";
import "./showcase.css";

const T: Record<Lang, Record<"map" | "zoom" | "empty", string>> = {
  vi: { map: "Vị trí trên sa bàn", zoom: "Phóng to", empty: "Hình ảnh đang được cập nhật." },
  en: { map: "Location on the model", zoom: "Enlarge", empty: "Images coming soon." },
  ko: { map: "모형 위치", zoom: "확대", empty: "이미지 준비 중입니다." },
};

export type ShowcaseTab = { id: string; label: string; photos: string[]; fit?: "cover" | "contain"; data?: ReactNode /* nội dung cột giữa của bảng thông tin khi mở tab này */ };

type ShowcaseProps = {
  lang: Lang;
  place: string; /* nơi đang xem; đổi nơi khác thì khung xem lớn tự đóng */
  kicker: string;
  name: string;
  desc?: string;
  tabs: ShowcaseTab[];
  short?: boolean; /* bảng thông tin thấp, dành cho trang ít số liệu */
  map: ReactNode; /* nội dung svg của bản đồ vị trí, toạ độ MAP_W × MAP_H */
  children?: ReactNode; /* cột giữa của bảng thông tin */
};

/* Khung trang giới thiệu: ảnh lớn có tab, bảng thông tin và bản đồ vị trí.
   Dùng chung cho trang loại hình và trang hạng mục tiện ích */
export default function Showcase({ lang, place, kicker, name, desc, tabs, short, map, children }: ShowcaseProps) {
  /* Mở Mặt bằng trước nếu đã có ảnh mặt bằng, chưa có thì mở tab đầu tiên */
  const [tabId, setTabId] = useState((tabs.find((x) => x.id === "plan" && x.photos.length > 0) ?? tabs[0]).id);
  const [index, setIndex] = useState(0);
  const [box, setBox] = useState<{ kind: "photo" | "map"; place: string } | null>(null);
  const closeBox = useCallback(() => setBox(null), []);
  const t = T[lang];

  const tab = tabs.find((x) => x.id === tabId) ?? tabs[0];
  const { photos } = tab;
  const photo = photos[index];
  /* Tab dùng chung ảnh với tab khác thì gọi ảnh theo tên tab gốc */
  const photoLabel = tabs.find((x) => x.photos === photos)?.label ?? tab.label;
  const zoomPhoto = () => setBox({ kind: "photo", place });

  const mapSvg = (
    <svg viewBox={MAP_VIEW} preserveAspectRatio="xMidYMid meet" role="img" aria-label={`${t.map}: ${place}`}>
      {map}
    </svg>
  );

  return (
    <>
      <section className={`type-page${short ? " short" : ""}`}>
        <div className="type-hero">
          {photo ? (
            <button type="button" className="type-photo" onClick={zoomPhoto} title={t.zoom}>
              <Image src={photo} alt={`${name} — ${photoLabel}`} fill sizes="85vw" className={tab.fit ?? "cover"} />
            </button>
          ) : (
            <p className="type-empty">{t.empty}</p>
          )}

          <div className="type-tabs" role="group">
            {tabs.map((x) => (
              <button
                key={x.id}
                type="button"
                className={x === tab ? "on" : undefined}
                aria-pressed={x === tab}
                onClick={() => {
                  setTabId(x.id);
                  if (x.photos !== photos) setIndex(0); /* tab dùng chung ảnh thì giữ nguyên ảnh đang xem */
                }}
              >
                {x.label}
                {!x.data && x.photos.length > 1 && <sup aria-hidden>{x.photos.length}</sup>}
              </button>
            ))}
          </div>

          {photo && (
            <div className="type-thumbs">
              {photos.length > 1 &&
                photos.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className={index === i ? "on" : undefined}
                    aria-pressed={index === i}
                    data-quiet
                    aria-label={`${photoLabel} ${i + 1}`}
                    onClick={() => setIndex(i)}
                  >
                    <Image src={src} alt="" fill sizes="100px" />
                  </button>
                ))}
              <button type="button" className="zoom" onClick={zoomPhoto} aria-label={t.zoom} title={t.zoom}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <div className="type-panel">
          <div className="type-intro">
            <small>{kicker}</small>
            <h2>{name}</h2>
            {desc && <p>{desc}</p>}
          </div>

          <div className="type-data">{tab.data ?? children}</div>

          <button type="button" className="type-map" onClick={() => setBox({ kind: "map", place })} title={t.zoom}>
            {mapSvg}
            <i>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
              </svg>
            </i>
            <span>{t.map}</span>
          </button>
        </div>
      </section>

      {box?.place === place &&
        (box.kind === "map" ? (
          <PhotoView lang={lang} caption={`${t.map} — ${place}`} onClose={closeBox}>
            {mapSvg}
          </PhotoView>
        ) : (
          <PhotoView lang={lang} caption={name} photos={photos} index={index} onIndex={setIndex} onClose={closeBox} />
        ))}
    </>
  );
}
