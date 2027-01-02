import Image from "next/image";
import type { CSSProperties } from "react";
import MapTools, { Upright, turnStyle, useMapTools } from "../map-tools";
import { focusView } from "../map-tools/focus";
import type { Lang } from "../types";
import { MAP_H, MAP_VIEW, MAP_W, ZONES, TYPE_NAMES, factLabel, type PickedType } from "../zones/data";
import TypePage from "../zones/type";
import { BLOCKS } from "./blocks";
import { PRODUCTS, hasPick, openPick, openProduct, productOf, type ProductSelection } from "./data";
import "./products.css";

const T: Record<Lang, Record<"chip" | "title" | "desc" | "map", string>> = {
  vi: {
    chip: "Toàn bộ công trình",
    title: "Tổng quan loại hình",
    desc: "Mỗi màu trên mặt bằng là một loại hình. Chọn loại hình, hoặc chọn thẳng zone để xem số căn và diện tích.",
    map: "Mặt bằng loại hình sản phẩm",
  },
  en: {
    chip: "Entire project",
    title: "Product type overview",
    desc: "Each colour on the plan is a product type. Choose a type, or go straight to a zone to see units and areas.",
    map: "Product type plan",
  },
  ko: {
    chip: "전체 프로젝트",
    title: "상품 유형 개요",
    desc: "배치도의 각 색상은 상품 유형을 나타냅니다. 유형을 선택하거나 구역을 바로 선택해 세대 수와 면적을 확인하세요.",
    map: "상품 유형 배치도",
  },
};

type ProductsProps = {
  lang: Lang;
  sel: ProductSelection;
  onSel: (sel: ProductSelection) => void;
};

/* 03 — Loại hình sản phẩm: mặt bằng tô màu theo loại hình và danh sách loại hình;
   bấm một mục thì chuyển sang trang loại hình (dùng chung với trang Phân khu) */
export default function Products({ lang, sel, onSel }: ProductsProps) {
  const t = T[lang];
  const { view } = sel;
  const tools = useMapTools(false);

  if (view)
    return (
      <TypePage key={view.id} lang={lang} picked={view} onZone={(zone) => onSel(openPick(sel, { zone, id: view.id }))} />
    );

  const isOn = (pick: PickedType) => hasPick(sel, pick) || sel.ids.some((id) => id === productOf(pick)?.id);

  return (
    <section className="zones products">
      <div className={`zones-map${tools.expanded ? " expanded" : ""}`} style={turnStyle(tools.turn)}>
        <svg
          viewBox={tools.focus ? focusView(BLOCKS.filter(isOn).map((b) => b.d), tools.turn) : MAP_VIEW}
          preserveAspectRatio="xMidYMid meet"
          role="group"
          aria-label={t.map}
          className={BLOCKS.some(isOn) ? "picked" : undefined}
        >
          <g className="map-spin">
            <image href="/img/products/masterplan.png" width={MAP_W} height={MAP_H} />
            {BLOCKS.map((b) => {
              const pick = { zone: b.zone, id: b.id };
              return (
                <path
                  key={`${b.zone}-${b.id}`}
                  d={b.d}
                  className={`products-block${isOn(pick) ? " on" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isOn(pick)}
                  aria-label={`${TYPE_NAMES[lang][b.id]} — Zone ${b.zone}`}
                  onClick={() => onSel(openPick(sel, pick))}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter" && e.key !== " ") return;
                    e.preventDefault();
                    onSel(openPick(sel, pick));
                  }}
                />
              );
            })}
            {tools.labels &&
              ZONES.map((z) => (
                <g key={z.id} className="map-zone" aria-hidden>
                  <Upright x={z.x} y={z.y}>
                    <circle cx={z.x} cy={z.y} r="16" />
                    <text x={z.x} y={z.y + 6}>
                      {z.id}
                    </text>
                  </Upright>
                </g>
              ))}
          </g>
        </svg>
        <MapTools lang={lang} tools={tools} />
      </div>

      <div className="zones-info">
        <span className="zones-chip">{t.chip}</span>
        <h2>{t.title}</h2>
        <p>{t.desc}</p>

        {PRODUCTS.map((p) => (
          <div
            key={p.id}
            className={`products-card${sel.ids.includes(p.id) ? " on" : ""}`}
            style={{ "--c": p.color } as CSSProperties}
          >
            <div className="pic">
              <Image src={p.photo} alt="" fill sizes="120px" />
            </div>
            <div className="txt">
              {/* Nút tên phủ kín cả thẻ; các nút zone nằm phía trên */}
              <button type="button" className="name" onClick={() => onSel(openProduct(sel, p))}>
                {TYPE_NAMES[lang][p.id]}
              </button>
              <em>{factLabel(lang, p.total)}</em>
              <div className="tags">
                {p.items.map((x) => (
                  <button
                    key={`${x.zone}-${x.id}`}
                    type="button"
                    className={hasPick(sel, x) ? "on" : undefined}
                    onClick={() => onSel(openPick(sel, x))}
                  >
                    {x.id === "social" ? TYPE_NAMES[lang].social : `Zone ${x.zone}`}
                  </button>
                ))}
              </div>
            </div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </div>
        ))}
      </div>
    </section>
  );
}
