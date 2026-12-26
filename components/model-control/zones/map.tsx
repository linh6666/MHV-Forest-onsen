import Image from "next/image";
import type { CSSProperties } from "react";
import type { Lang } from "../types";
import { MAP_H, MAP_W, ZONES, openItem, type ZoneSelection } from "./data";

export type MapView = "plan" | "view";

const T: Record<Lang, Record<MapView | "caption", string>> = {
  vi: {
    plan: "Mặt bằng",
    view: "Phối cảnh",
    caption: "Mặt bằng: FO;RES Starlake Masterplan · QHCT 1/500",
  },
  en: {
    plan: "Site plan",
    view: "Perspective",
    caption: "Site plan: FO;RES Starlake Masterplan · Detailed plan 1/500",
  },
  ko: {
    plan: "배치도",
    view: "투시도",
    caption: "배치도: FO;RES Starlake Masterplan · 상세계획 1/500",
  },
};

type ZonesMapProps = {
  lang: Lang;
  sel: ZoneSelection;
  onSel: (sel: ZoneSelection) => void;
  view: MapView;
  onView: (view: MapView) => void;
};

/* Bản đồ zone, dùng chung cho trang tổng quan và trang chi tiết */
export default function ZonesMap({ lang, sel, onSel, view, onView }: ZonesMapProps) {
  const t = T[lang];

  return (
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
                  onClick={() => onSel(openItem(sel, z.id))}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter" && e.key !== " ") return;
                    e.preventDefault();
                    onSel(openItem(sel, z.id));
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
          <span className="zones-caption">{t.caption}</span>
        </>
      ) : (
        <div className="zones-photo">
          <div className="zones-photo-box">
            <Image src="/img/Introduce.jpg" alt="FO;RES Starlake" fill sizes="100vw" />
            {ZONES.map((z) => {
              const on = sel.ids.includes(z.id);
              return (
                <button
                  key={z.id}
                  type="button"
                  className={`zones-mark${on ? " on" : ""}`}
                  style={{ left: `${z.px}%`, top: `${z.py}%` }}
                  aria-label={`Zone ${z.id} — ${z.name}`}
                  aria-pressed={on}
                  onClick={() => onSel(openItem(sel, z.id))}
                >
                  <i>{z.id}</i>
                  <span>Zone {z.id}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <span className="zones-north" aria-hidden>
        N
      </span>

      <div className="zones-view" role="group">
        {(["plan", "view"] as const).map((v) => (
          <button
            key={v}
            type="button"
            className={view === v ? "on" : undefined}
            aria-pressed={view === v}
            onClick={() => onView(v)}
          >
            {t[v]}
          </button>
        ))}
      </div>
    </div>
  );
}
