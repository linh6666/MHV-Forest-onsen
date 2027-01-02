import MapTools, { Upright, turnStyle, useMapTools } from "../map-tools";
import { focusView } from "../map-tools/focus";
import type { Lang } from "../types";
import { MAP_CAPTION, MAP_H, MAP_VIEW, MAP_W } from "../zones/data";
import { BLOCKS } from "./blocks";
import { GROUPS, LABELS, itemName, openView, type AmenitySelection } from "./data";
import LitPlan from "./lit";

const T: Record<Lang, { map: string; lit: string }> = {
  vi: { map: "Mặt bằng tiện ích", lit: "Đang sáng trên sa bàn" },
  en: { map: "Amenity plan", lit: "Lit on the model" },
  ko: { map: "편의시설 배치도", lit: "모형에서 점등 중" },
};

type AmenitiesMapProps = {
  lang: Lang;
  sel: AmenitySelection;
  onSel: (sel: AmenitySelection) => void;
};

type Block = (typeof BLOCKS)[number];

/* Mảng được tô sáng: nhóm của trang đang xem, cộng với các mục đang tích */
function isLit({ ids, items, view, multi }: AmenitySelection, b: Block) {
  if (view?.group === b.group) return true;
  if (view && !multi) return false;
  return ids.includes(b.group) || Boolean(b.item && items.includes(b.item));
}

/* Bề rộng nhãn theo độ dài chữ; chữ Hàn rộng gấp đôi */
const labelWidth = (text: string) => [...text].reduce((w, c) => w + (/[가-힣]/.test(c) ? 9 : 4.8), 8);

/* Mặt bằng tiện ích. Trang tổng quan: đủ màu các nhóm; trang nhóm: nền nhạt, chỉ nhóm đang xem sáng màu */
export default function AmenitiesMap({ lang, sel, onSel }: AmenitiesMapProps) {
  const t = T[lang];
  const tools = useMapTools();
  const soft = Boolean(sel.view);
  const current = GROUPS.find((g) => g.id === sel.view?.group);
  const lit = BLOCKS.filter((b) => isLit(sel, b));

  return (
    <div className={`zones-map${tools.expanded ? " expanded" : ""}`} style={turnStyle(tools.turn)}>
      <svg viewBox={tools.focus ? focusView(lit.map((b) => b.d), tools.turn) : MAP_VIEW} preserveAspectRatio="xMidYMid meet" role="group" aria-label={t.map}>
        <g className="map-spin">
          {soft ? (
            <LitPlan lit={lit} />
          ) : (
            /* Bản không có nhãn in sẵn: nhãn vẽ ở dưới để ẩn hiện và đứng thẳng khi xoay */
            <image href="/img/amenities/masterplan-plain.png" width={MAP_W} height={MAP_H} />
          )}

          {/* Lớp phủ làm mờ mặt bằng, chừa lại các mảng đang sáng */}
          {!soft && lit.length > 0 && (
            <path
              className="amen-veil"
              fillRule="evenodd"
              d={`M0,0H${MAP_W}V${MAP_H}H0Z${lit.map((b) => b.d).join("")}`}
            />
          )}

          {BLOCKS.map((b) => {
            const group = GROUPS.find((g) => g.id === b.group);
            const on = lit.includes(b);
            const open = () => onSel(openView(sel, b.group, b.item));
            return (
              <path
                key={b.group + (b.item ?? "")}
                d={b.d}
                fillRule="evenodd"
                className={`amen-block${on && !soft ? " on" : ""}`}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-label={b.item ? itemName(lang, b.item) : group?.name[lang]}
                onClick={open}
                onKeyDown={(e) => {
                  if (e.key !== "Enter" && e.key !== " ") return;
                  e.preventDefault();
                  open();
                }}
              />
            );
          })}

          {LABELS.map((l) => {
            if (!tools.labels) return null;
            if (soft && !lit.some((b) => b.group === l.group && b.item === l.item)) return null;
            const text = soft && l.item ? itemName(lang, l.item) : l.name[lang];
            const w = soft ? labelWidth(text) : Math.max(l.w, labelWidth(text));
            return (
              <g key={l.name.en} className="amen-label">
                <Upright x={l.x} y={l.y}>
                  <rect x={l.x - w / 2} y={l.y - 7} width={w} height="14" rx="1" />
                  <text x={l.x} y={l.y + 3.2}>
                    {text}
                  </text>
                </Upright>
              </g>
            );
          })}
        </g>
      </svg>
      <MapTools lang={lang} tools={tools} />
      {current && (
        <>
          <span className="amen-legend">
            <i style={{ background: current.lit }} />
            {t.lit}
          </span>
          <span className="zones-caption">{MAP_CAPTION[lang]}</span>
        </>
      )}
    </div>
  );
}
