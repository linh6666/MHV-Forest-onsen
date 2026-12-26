import type { CSSProperties } from "react";
import type { Lang } from "../types";
import { GROUPS, itemName, openView, type AmenitySelection } from "./data";
import AmenityDetail from "./detail";
import AmenityItem from "./item";
import AmenitiesMap from "./map";
import "./amenities.css";

const T: Record<Lang, Record<"chip" | "title" | "desc", string>> = {
  vi: {
    chip: "Toàn bộ tiện ích",
    title: "Tổng quan tiện ích",
    desc: "Chọn một nhóm để sáng trên sa bàn. Thương mại và Cảnh quan có thêm từng hạng mục bên trong.",
  },
  en: {
    chip: "All amenities",
    title: "Amenity overview",
    desc: "Choose a group to light it on the model. Commerce and Landscape also have individual items inside.",
  },
  ko: {
    chip: "전체 편의시설",
    title: "편의시설 개요",
    desc: "그룹을 선택하면 모형에 조명이 켜집니다. 상업과 조경은 세부 항목도 볼 수 있습니다.",
  },
};

type AmenitiesProps = {
  lang: Lang;
  sel: AmenitySelection;
  onSel: (sel: AmenitySelection) => void;
};

/* 04 — Tiện ích: mặt bằng tô màu theo nhóm và danh sách nhóm; bấm một nhóm thì chuyển sang trang nhóm, bấm tiếp hạng mục thì sang trang hạng mục */
export default function Amenities({ lang, sel, onSel }: AmenitiesProps) {
  const t = T[lang];
  const group = GROUPS.find((g) => g.id === sel.view?.group);
  const item = sel.view?.item;

  if (item) return <AmenityItem key={item} lang={lang} item={item} />;

  return (
    <section className={`zones amenities${group ? " soft" : ""}`}>
      <AmenitiesMap lang={lang} sel={sel} onSel={onSel} />

      {group ? (
        <AmenityDetail lang={lang} group={group} sel={sel} onSel={onSel} />
      ) : (
        <div className="zones-info">
          <span className="zones-chip">{t.chip}</span>
          <h2>{t.title}</h2>
          <p>{t.desc}</p>

          {GROUPS.map((g) => {
            const on = sel.ids.includes(g.id);
            return (
              <button
                key={g.id}
                type="button"
                className={`amen-card${on ? " on" : ""}`}
                style={{ "--c": g.color } as CSSProperties}
                aria-pressed={on}
                onClick={() => onSel(openView(sel, g.id))}
              >
                <i />
                <span>
                  <b>{g.name[lang]}</b>
                  {g.items.length > 0 && <em>{g.items.map((id) => itemName(lang, id)).join(" · ")}</em>}
                </span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
