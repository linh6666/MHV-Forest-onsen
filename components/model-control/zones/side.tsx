import type { Lang } from "../types";
import { TYPE_NAMES, ZONES, toggleZone, type ZoneSelection } from "./data";

const T: Record<Lang, { title: string; hint: string }> = {
  vi: { title: "Phân khu", hint: "Chọn một zone để xem các loại hình trong zone." },
  en: { title: "Zones", hint: "Select a zone to see its product types." },
  ko: { title: "구역", hint: "구역을 선택하면 해당 상품 유형을 볼 수 있습니다." },
};

type ZonesSideProps = {
  lang: Lang;
  sel: ZoneSelection;
  onSel: (sel: ZoneSelection) => void;
};

/* Danh sách zone trong cột menu: zone đang chọn mở ra các loại hình sản phẩm */
export default function ZonesSide({ lang, sel, onSel }: ZonesSideProps) {
  const t = T[lang];

  return (
    <div className="mc-sub zones-side">
      <h5>{t.title}</h5>
      {ZONES.map((z) => {
        const on = sel.ids.includes(z.id);
        return (
          <div key={z.id} className={`zones-item${on ? " on" : ""}`}>
            <button type="button" aria-expanded={on} onClick={() => onSel(toggleZone(sel, z.id))}>
              <i />
              Zone {z.id}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 9l7 7 7-7" />
              </svg>
            </button>
            {on && (
              <ul>
                {z.types.map((id) => (
                  <li key={id}>{TYPE_NAMES[lang][id]}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
      <p className="mc-hint">{t.hint}</p>
    </div>
  );
}
