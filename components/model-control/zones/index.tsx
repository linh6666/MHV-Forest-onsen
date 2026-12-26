"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { Lang } from "../types";
import { MAP_H, MAP_W, TYPE_NAMES, ZONES, toggleZone, type ZoneSelection } from "./data";
import "./zones.css";

const T: Record<
  Lang,
  Record<"plan" | "view" | "caption" | "chip" | "title" | "desc" | "phase", string>
> = {
  vi: {
    plan: "Mặt bằng",
    view: "Phối cảnh",
    caption: "Mặt bằng: FO;RES Starlake Masterplan · QHCT 1/500",
    chip: "Toàn bộ công trình",
    title: "Tổng quan phân khu",
    desc: "4 phân khu, 2 giai đoạn. Chạm vào một zone để xem các loại hình sản phẩm trong zone đó.",
    phase: "Giai đoạn",
  },
  en: {
    plan: "Site plan",
    view: "Perspective",
    caption: "Site plan: FO;RES Starlake Masterplan · Detailed plan 1/500",
    chip: "Entire project",
    title: "Zone overview",
    desc: "4 zones, 2 phases. Tap a zone to see the product types in it.",
    phase: "Phase",
  },
  ko: {
    plan: "배치도",
    view: "투시도",
    caption: "배치도: FO;RES Starlake Masterplan · 상세계획 1/500",
    chip: "전체 프로젝트",
    title: "구역 개요",
    desc: "4개 구역, 2단계. 구역을 누르면 해당 구역의 상품 유형을 볼 수 있습니다.",
    phase: "단계",
  },
};

type ZonesProps = {
  lang: Lang;
  sel: ZoneSelection;
  onSel: (sel: ZoneSelection) => void;
};

/* 02 — Phân khu: mặt bằng tổng thể và danh sách zone */
export default function Zones({ lang, sel, onSel }: ZonesProps) {
  const [view, setView] = useState<"plan" | "view">("plan");
  const t = T[lang];

  return (
    <section className="zones">
      <div className="zones-map">
        {view === "plan" ? (
          <>
            <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="xMidYMid slice" role="group" aria-label={t.plan}>
              <image href="/img/zones-masterplan.png" width={MAP_W} height={MAP_H} />
              {ZONES.map((z) => {
                const on = sel.ids.includes(z.id);
                return (
                  <g
                    key={z.id}
                    className={`zones-area${on ? " on" : ""}`}
                    style={{ "--c": z.color } as CSSProperties}
                    role="button"
                    tabIndex={0}
                    aria-pressed={on}
                    aria-label={`Zone ${z.id} — ${z.name}`}
                    onClick={() => onSel(toggleZone(sel, z.id))}
                    onKeyDown={(e) => {
                      if (e.key !== "Enter" && e.key !== " ") return;
                      e.preventDefault();
                      onSel(toggleZone(sel, z.id));
                    }}
                  >
                    <polygon points={z.outline} />
                    <circle cx={z.x} cy={z.y} r="19.5" />
                    <text x={z.x} y={z.y + 3} className="num">
                      {z.id}
                    </text>
                    <text x={z.x} y={z.y + 12.5} className="lab">
                      ZONE
                    </text>
                  </g>
                );
              })}
            </svg>
            <span className="zones-north" aria-hidden>
              N
            </span>
            <span className="zones-caption">{t.caption}</span>
          </>
        ) : (
          <Image src="/img/Introduce.jpg" alt="FO;RES Starlake" fill sizes="70vw" className="zones-photo" />
        )}

        <div className="zones-view" role="group">
          {(["plan", "view"] as const).map((v) => (
            <button
              key={v}
              type="button"
              className={view === v ? "on" : undefined}
              aria-pressed={view === v}
              onClick={() => setView(v)}
            >
              {t[v]}
            </button>
          ))}
        </div>
      </div>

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
              onClick={() => onSel(toggleZone(sel, z.id))}
            >
              <i>{z.id}</i>
              <span>
                <small>
                  Zone 0{z.id} · {lang === "ko" ? `${z.phase}${t.phase}` : `${t.phase} ${z.phase}`}
                </small>
                <b>{z.name}</b>
                <em>{z.types.map((id) => TYPE_NAMES[lang][id]).join(" · ")}</em>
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
