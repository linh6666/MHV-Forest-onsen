import Image from "next/image";
import { useCallback, useState } from "react";
import type { Lang } from "../../types";
import {
  MAP_H,
  MAP_W,
  TYPE_INFO,
  TYPE_NAMES,
  ZONES,
  countLabel,
  openItem,
  type Gallery,
  type PickedType,
  type ZoneSelection,
} from "../data";
import PhotoView from "../photo";
import "./type.css";

type Tab = keyof Gallery;

const TABS: Tab[] = ["view", "plan", "front"];

const T: Record<
  Lang,
  Record<Tab | "units" | "towers" | "floors" | "area" | "map" | "zoom" | "empty", string>
> = {
  vi: {
    view: "Phối cảnh",
    plan: "Mặt bằng",
    front: "Mặt đứng",
    units: "Số căn",
    towers: "Số toà",
    floors: "Số tầng",
    area: "Diện tích đất · nhỏ nhất – lớn nhất",
    map: "Vị trí trên sa bàn",
    zoom: "Phóng to",
    empty: "Hình ảnh đang được cập nhật.",
  },
  en: {
    view: "Perspective",
    plan: "Floor plan",
    front: "Elevation",
    units: "Units",
    towers: "Towers",
    floors: "Floors",
    area: "Land area · smallest – largest",
    map: "Location on the model",
    zoom: "Enlarge",
    empty: "Images coming soon.",
  },
  ko: {
    view: "투시도",
    plan: "평면도",
    front: "입면도",
    units: "세대 수",
    towers: "동 수",
    floors: "층수",
    area: "대지 면적 · 최소 – 최대",
    map: "모형 위치",
    zoom: "확대",
    empty: "이미지 준비 중입니다.",
  },
};

type TypePageProps = {
  lang: Lang;
  picked: PickedType;
  sel: ZoneSelection;
  onSel: (sel: ZoneSelection) => void;
};

/* Trang một loại hình trong zone: hình ảnh, số liệu, so sánh giữa các zone và vị trí */
export default function TypePage({ lang, picked, sel, onSel }: TypePageProps) {
  const [tab, setTab] = useState<Tab>("view");
  const [index, setIndex] = useState(0);
  /* Khung xem lớn đang mở của zone nào; chuyển sang zone khác thì tự đóng */
  const [box, setBox] = useState<{ kind: "photo" | "map"; zone: number } | null>(null);
  const closeBox = useCallback(() => setBox(null), []);
  const t = T[lang];

  const zone = ZONES.find((z) => z.id === picked.zone);
  const data = zone?.types.find((x) => x.id === picked.id);
  if (!zone || !data) return null;

  const name = TYPE_NAMES[lang][picked.id];
  const info = TYPE_INFO[picked.id];
  const gallery: Gallery = { ...info?.gallery, view: [...(info?.gallery?.view ?? []), zone.aerial] };
  const photos = gallery[tab] ?? [];
  const photo = photos[index];

  const stats = [
    { label: t.units, value: data.units },
    { label: t.towers, value: data.towers },
    { label: t.floors, value: data.floors ?? info?.floors },
    { label: t.area, value: data.area, unit: "m²" },
  ].filter((s) => s.value);

  /* slice: phủ kín ô nhỏ; meet: hiện trọn bản đồ khi phóng to */
  const map = (fit: "slice" | "meet") => (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      preserveAspectRatio={`xMidYMid ${fit}`}
      role="img"
      aria-label={`${t.map}: Zone ${zone.id}`}
    >
      <image href="/img/zones-masterplan.png" width={MAP_W} height={MAP_H} />
      <polygon points={zone.outline} />
    </svg>
  );

  return (
    <>
      <section className="type-page">
        <div className="type-hero">
          {photo ? (
            <button type="button" className="type-photo" onClick={() => setBox({ kind: "photo", zone: zone.id })} title={t.zoom}>
              <Image
                src={photo}
                alt={`${name} — ${t[tab]}`}
                fill
                sizes="85vw"
                className={tab === "view" ? "cover" : "contain"}
              />
            </button>
          ) : (
            <p className="type-empty">{t.empty}</p>
          )}

          <div className="type-tabs" role="group">
            {TABS.map((id) => {
              const count = gallery[id]?.length ?? 0;
              return (
                <button
                  key={id}
                  type="button"
                  className={tab === id ? "on" : undefined}
                  aria-pressed={tab === id}
                  onClick={() => {
                    setTab(id);
                    setIndex(0);
                  }}
                >
                  {t[id]}
                  {count > 1 && <sup>{count}</sup>}
                </button>
              );
            })}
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
                    aria-label={`${t[tab]} ${i + 1}`}
                    onClick={() => setIndex(i)}
                  >
                    <Image src={src} alt="" fill sizes="100px" />
                  </button>
                ))}
              <button type="button" className="zoom" onClick={() => setBox({ kind: "photo", zone: zone.id })} aria-label={t.zoom} title={t.zoom}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <div className="type-panel">
          <div className="type-intro">
            <small>
              Zone {zone.id} · {zone.name}
            </small>
            <h2>{name}</h2>
            {info?.desc && <p>{info.desc[lang]}</p>}
          </div>

          <div className="type-data">
            {stats.length > 0 && (
              <dl>
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>
                      {s.value}
                      {s.unit && <small>{s.unit}</small>}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="type-zones">
              {ZONES.map((z) => {
                const other = z.types.find((x) => x.id === picked.id);
                if (!other) return null;
                const on = z.id === zone.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    className={on ? "on" : undefined}
                    aria-current={on ? "true" : undefined}
                    onClick={() => onSel(openItem(sel, z.id, picked.id))}
                  >
                    <b>Zone {z.id}</b>
                    <span>{countLabel(lang, other)}</span>
                    <span>{other.area && `${other.area} m²`}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button type="button" className="type-map" onClick={() => setBox({ kind: "map", zone: zone.id })} title={t.zoom}>
            {map("slice")}
            <i>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
              </svg>
            </i>
            <span>{t.map}</span>
          </button>
        </div>
      </section>

      {box?.zone === zone.id &&
        (box.kind === "map" ? (
          <PhotoView lang={lang} caption={`${t.map} — Zone ${zone.id}`} onClose={closeBox}>
            {map("meet")}
          </PhotoView>
        ) : (
          <PhotoView lang={lang} caption={name} photos={photos} index={index} onIndex={setIndex} onClose={closeBox} />
        ))}
    </>
  );
}
