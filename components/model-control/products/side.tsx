import type { Lang } from "../types";
import { TYPE_NAMES, ZONES, countLabel } from "../zones/data";
import {
  PRODUCTS,
  hasPick,
  isView,
  toggleOpen,
  togglePick,
  toggleProduct,
  type ProductSelection,
} from "./data";

const T: Record<Lang, { title: string; multi: string; list: string }> = {
  vi: { title: "Loại hình sản phẩm", multi: "Chế độ Nhiều: chạm để bật/tắt từng mục.", list: "Mở/đóng danh sách zone" },
  en: { title: "Product types", multi: "Multi mode: tap to turn each item on or off.", list: "Show/hide zones" },
  ko: { title: "상품 유형", multi: "다중 모드: 항목을 눌러 켜거나 끄세요.", list: "구역 열기/닫기" },
};

type ProductsSideProps = {
  lang: Lang;
  sel: ProductSelection;
  onSel: (sel: ProductSelection) => void;
};

/* Danh sách loại hình trong cột menu: bấm tên để chọn, bấm mũi tên để chỉ mở/đóng danh sách zone */
export default function ProductsSide({ lang, sel, onSel }: ProductsSideProps) {
  const t = T[lang];

  return (
    <div className="mc-sub zones-side">
      <h5>{t.title}</h5>
      {PRODUCTS.map((p) => {
        const name = TYPE_NAMES[lang][p.id];
        const on = sel.ids.includes(p.id);
        const open = sel.open === p.id;
        return (
          <div key={p.id} className={`zones-item${on ? " on" : ""}${open ? " open" : ""}`}>
            <div className="zones-row">
              <button type="button" aria-pressed={on} onClick={() => onSel(toggleProduct(sel, p))}>
                <i />
                {name}
              </button>
              <button
                type="button"
                className="arrow"
                aria-expanded={open}
                aria-label={`${t.list} — ${name}`}
                onClick={() => onSel(toggleOpen(sel, p.id))}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M5 9l7 7 7-7" />
                </svg>
              </button>
            </div>
            {open && (
              <ul>
                {p.items.map((x) => {
                  const picked = hasPick(sel, x);
                  const data = ZONES.find((z) => z.id === x.zone)?.types.find((type) => type.id === x.id);
                  return (
                    <li key={x.zone} className={`${picked ? "on" : ""}${isView(sel, x) ? " cur" : ""}`}>
                      <button type="button" aria-pressed={picked} onClick={() => onSel(togglePick(sel, x))}>
                        <i />
                        {x.id === "social" ? TYPE_NAMES[lang].social : `Zone ${x.zone}`}
                        <small>{data && countLabel(lang, data)}</small>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
      {sel.multi && <p className="mc-hint">{t.multi}</p>}
    </div>
  );
}
