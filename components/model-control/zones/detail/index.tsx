import Image from "next/image";
import { useCallback, useState } from "react";
import type { Lang } from "../../types";
import {
  TYPE_NAMES,
  TYPE_PHOTOS,
  factLabel,
  hasType,
  openItem,
  phaseLabel,
  type Zone,
  type ZoneSelection,
} from "../data";
import ZonesMap, { type MapView } from "../map";
import PhotoView from "../photo";
import "./detail.css";

const T: Record<Lang, Record<"types" | "zone" | "zoom", string>> = {
  vi: { types: "Loại hình trong phân khu", zone: "Phân khu", zoom: "Xem ảnh lớn" },
  en: { types: "Product types in this zone", zone: "Zones", zoom: "View larger" },
  ko: { types: "구역 내 상품 유형", zone: "구역", zoom: "크게 보기" },
};

type ZoneDetailProps = {
  lang: Lang;
  zone: Zone;
  sel: ZoneSelection;
  onSel: (sel: ZoneSelection) => void;
};

/* Trang chi tiết một zone: vị trí trên bản đồ (mở Mặt bằng trước), mô tả và các loại hình */
export default function ZoneDetail({ lang, zone, sel, onSel }: ZoneDetailProps) {
  const [view, setView] = useState<MapView>("plan");
  /* Zone đang xem ảnh lớn; chuyển sang zone khác thì ảnh tự đóng */
  const [photoOf, setPhotoOf] = useState<number | null>(null);
  const closePhoto = useCallback(() => setPhotoOf(null), []);
  const t = T[lang];

  return (
    <>
      <section className="zones">
        <ZonesMap lang={lang} sel={sel} onSel={onSel} view={view} onView={setView} />

        <div className="zones-info zone-detail">
          <small>{phaseLabel(lang, zone)}</small>
          <h2>{zone.name}</h2>
          {zone.desc && <p>{zone.desc[lang]}</p>}

          <h3>{t.types}</h3>
          {zone.types.map((type) => {
            const on = hasType(sel, zone.id, type.id);
            const photo = TYPE_PHOTOS[type.id];
            const fact = factLabel(lang, type);
            return (
              <button
                key={type.id}
                type="button"
                className={`zone-type${on ? " on" : ""}`}
                aria-pressed={on}
                onClick={() => onSel(openItem(sel, zone.id, type.id))}
              >
                <span className="pic">{photo && <Image src={photo} alt="" fill sizes="120px" />}</span>
                <span className="txt">
                  <b>{TYPE_NAMES[lang][type.id]}</b>
                  {fact && <em>{fact}</em>}
                </span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            );
          })}

          {zone.photo && (
            <button type="button" className="zone-pic" onClick={() => setPhotoOf(zone.id)} title={t.zoom}>
              <Image src={zone.photo} alt={t.zoom} fill sizes="25vw" />
              <span>
                Zone {zone.id} · {zone.name}
              </span>
            </button>
          )}
        </div>
      </section>

      {zone.photo && photoOf === zone.id && (
        <PhotoView lang={lang} photos={[zone.photo]} caption={`${t.zone} — Zone ${zone.id}`} onClose={closePhoto} />
      )}
    </>
  );
}
