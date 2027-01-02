import Image from "next/image";
import type { CSSProperties } from "react";
import MapTools, { Upright, turnStyle, useMapTools } from "../map-tools";
import { focusView } from "../map-tools/focus";
import type { Lang } from "../types";
import { MAP_CAPTION, MAP_H, MAP_VIEW, MAP_W, ZONES, openItem, type ZoneSelection } from "./data";

export type MapView = "plan" | "view";

const T: Record<Lang, Record<MapView, string>> = {
  vi: {
    plan: "Mặt bằng",
    view: "Phối cảnh",
  },
  en: {
    plan: "Site plan",
    view: "Perspective",
  },
  ko: {
    plan: "배치도",
    view: "투시도",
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
  const tools = useMapTools();
  const picked = ZONES.filter((z) => sel.ids.includes(z.id) || sel.view?.zone === z.id);
  /* Phối cảnh: phóng quanh các zone đang chọn, chưa chọn thì phóng giữa dự án */
  const mid = (key: "px" | "py") => (picked.length ? picked.reduce((sum, z) => sum + z[key], 0) / picked.length : 52);

  return (
    <div className={`zones-map${tools.labels ? "" : " no-labels"}${tools.expanded ? " expanded" : ""}`} style={turnStyle(tools.turn)}>
      {view === "plan" ? (
        <>
          <svg viewBox={tools.focus ? focusView(picked.map((z) => z.outline), tools.turn) : MAP_VIEW} preserveAspectRatio="xMidYMid meet" role="group" aria-label={t.plan}>
            <g className="map-spin">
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
                    <Upright x={z.x} y={z.y}>
                      <circle cx={z.x} cy={z.y} r="19.5" />
                      <text x={z.x} y={z.y + 3} className="num">
                        {z.id}
                      </text>
                      <text x={z.x} y={z.y + 12.5} className="lab">
                        ZONE
                      </text>
                    </Upright>
                  </g>
                );
              })}
            </g>
          </svg>
          <span className="zones-caption">{MAP_CAPTION[lang]}</span>
        </>
      ) : (
        <div className="zones-photo">
          <div className="back" aria-hidden>
            <Image src="/img/Introduce.jpg" alt="" fill sizes="100vw" />
          </div>
          <div
            className="zones-photo-box"
            style={tools.focus ? { scale: "1.7", transformOrigin: `${mid("px")}% ${mid("py")}%` } : undefined}
          >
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

      {/* Ảnh phối cảnh chụp từ góc khác nên không dùng la bàn */}
      <MapTools lang={lang} tools={tools} compass={view === "plan"} />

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
