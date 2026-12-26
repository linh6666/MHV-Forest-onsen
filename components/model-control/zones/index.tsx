"use client";

import { useState, type CSSProperties } from "react";
import type { Lang } from "../types";
import { TYPE_NAMES, ZONES, openItem, phaseLabel, type ZoneSelection } from "./data";
import ZoneDetail from "./detail";
import ZonesMap, { type MapView } from "./map";
import TypePage from "./type";
import "./zones.css";

const T: Record<Lang, Record<"chip" | "title" | "desc", string>> = {
  vi: {
    chip: "Toàn bộ công trình",
    title: "Tổng quan phân khu",
    desc: "4 phân khu, 2 giai đoạn. Chạm vào một zone để xem các loại hình sản phẩm trong zone đó.",
  },
  en: {
    chip: "Entire project",
    title: "Zone overview",
    desc: "4 zones, 2 phases. Tap a zone to see the product types in it.",
  },
  ko: {
    chip: "전체 프로젝트",
    title: "구역 개요",
    desc: "4개 구역, 2단계. 구역을 누르면 해당 구역의 상품 유형을 볼 수 있습니다.",
  },
};

type ZonesProps = {
  lang: Lang;
  sel: ZoneSelection;
  onSel: (sel: ZoneSelection) => void;
};

/* 02 — Phân khu: mặt bằng tổng thể và danh sách zone; bấm một zone thì chuyển sang trang chi tiết */
export default function Zones({ lang, sel, onSel }: ZonesProps) {
  const [view, setView] = useState<MapView>("plan");
  const t = T[lang];
  const zone = ZONES.find((z) => z.id === sel.view?.zone);
  const typeId = sel.view?.id;

  if (zone && typeId)
    return (
      <TypePage
        key={typeId}
        lang={lang}
        picked={{ zone: zone.id, id: typeId }}
        onZone={(id) => onSel(openItem(sel, id, typeId))}
      />
    );
  if (zone) return <ZoneDetail lang={lang} zone={zone} sel={sel} onSel={onSel} />;

  return (
    <section className="zones">
      <ZonesMap lang={lang} sel={sel} onSel={onSel} view={view} onView={setView} />

      <div className="zones-info">
        <span className="zones-chip">{t.chip}</span>
        <h2>{t.title}</h2>
        <p>{t.desc}</p>

        {ZONES.map((z) => {
          const on = sel.ids.includes(z.id);
          return (
            <button
              key={z.id}
              type="button"
              className={`zones-card${on ? " on" : ""}`}
              style={{ "--c": z.color } as CSSProperties}
              aria-pressed={on}
              onClick={() => onSel(openItem(sel, z.id))}
            >
              <i>{z.id}</i>
              <span>
                <small>{phaseLabel(lang, z)}</small>
                <b>{z.name}</b>
                <em>{z.types.map((type) => TYPE_NAMES[lang][type.id]).join(" · ")}</em>
              </span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          );
        })}
      </div>
    </section>
  );
}
