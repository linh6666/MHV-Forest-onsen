import type { Lang } from "../types";
import { TYPE_NAMES } from "../zones/data";
import ModeSwitch from "../zones/mode";
import { PRODUCTS, goToPick, productOf, setMulti, type ProductSelection } from "./data";

const T: Record<Lang, Record<"back" | "title" | "zone", string>> = {
  vi: { back: "Quay lại", title: "Loại hình sản phẩm", zone: "Phân khu" },
  en: { back: "Back", title: "Product types", zone: "Zone" },
  ko: { back: "뒤로", title: "상품 유형", zone: "구역" },
};

type ProductsHeadProps = {
  lang: Lang;
  sel: ProductSelection;
  onSel: (sel: ProductSelection) => void;
  onBack: () => void;
};

/* Phần đầu trang Loại hình sản phẩm, đặt trong thanh công cụ */
export default function ProductsHead({ lang, sel, onSel, onBack }: ProductsHeadProps) {
  const t = T[lang];
  const { view } = sel;
  const product = productOf(view);

  return (
    <>
      <div className="zones-head">
        <button type="button" onClick={onBack}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M15 5l-7 7 7 7" />
          </svg>
          {t.back}
        </button>
        {product && view ? (
          <>
            <select
              aria-label={t.title}
              value={product.id}
              onChange={(e) => {
                /* Giữ zone đang xem nếu loại hình mới cũng có ở zone đó */
                const next = PRODUCTS.find((p) => p.id === e.target.value);
                if (next) onSel(goToPick(sel, next.items.find((x) => x.zone === view.zone) ?? next.items[0]));
              }}
            >
              {PRODUCTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {TYPE_NAMES[lang][p.id]}
                </option>
              ))}
            </select>
            <select
              aria-label={t.zone}
              value={view.zone}
              onChange={(e) => {
                const next = product.items.find((x) => x.zone === Number(e.target.value));
                if (next) onSel(goToPick(sel, next));
              }}
            >
              {product.items.map((x) => (
                <option key={x.zone} value={x.zone}>
                  {x.id === "social" ? TYPE_NAMES[lang].social : `Zone ${x.zone}`}
                </option>
              ))}
            </select>
          </>
        ) : (
          <>
            <i>03</i>
            <h1>{t.title}</h1>
          </>
        )}
      </div>

      <ModeSwitch lang={lang} multi={sel.multi} onMulti={(multi) => onSel(setMulti(sel, multi))} />
    </>
  );
}
