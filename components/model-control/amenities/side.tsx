import type { Lang } from "../types";
import { GROUPS, itemName, toggleGroup, toggleItem, toggleOpen, type AmenitySelection } from "./data";

const T: Record<Lang, { title: string; multi: string; list: string }> = {
  vi: { title: "Tiện ích", multi: "Chế độ Nhiều: chạm để bật/tắt từng mục.", list: "Mở/đóng hạng mục" },
  en: { title: "Amenities", multi: "Multi mode: tap to turn each item on or off.", list: "Show/hide items" },
  ko: { title: "편의시설", multi: "다중 모드: 항목을 눌러 켜거나 끄세요.", list: "항목 열기/닫기" },
};

type AmenitiesSideProps = {
  lang: Lang;
  sel: AmenitySelection;
  onSel: (sel: AmenitySelection) => void;
};

/* Danh sách nhóm tiện ích trong cột menu; nhóm có hạng mục thì có thêm mũi tên mở/đóng */
export default function AmenitiesSide({ lang, sel, onSel }: AmenitiesSideProps) {
  const t = T[lang];

  return (
    <div className="mc-sub zones-side">
      <h5>{t.title}</h5>
      {GROUPS.map((g) => {
        const on = sel.ids.includes(g.id);
        const hasItems = g.items.length > 0;
        const open = hasItems && sel.open === g.id;
        return (
          <div key={g.id} className={`zones-item${on ? " on" : ""}${open ? " open" : ""}${sel.view?.group === g.id ? " cur" : ""}`}>
            <div className="zones-row">
              <button type="button" aria-pressed={on} onClick={() => onSel(toggleGroup(sel, g.id))}>
                <i />
                {g.name[lang]}
              </button>
              {hasItems && (
                <button
                  type="button"
                  className="arrow"
                  aria-expanded={open}
                  aria-label={`${t.list} — ${g.name[lang]}`}
                  onClick={() => onSel(toggleOpen(sel, g.id))}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M5 9l7 7 7-7" />
                  </svg>
                </button>
              )}
            </div>
            {open && (
              <ul>
                {g.items.map((id) => {
                  const picked = sel.items.includes(id);
                  return (
                    <li key={id} className={`${picked ? "on" : ""}${sel.view?.item === id ? " cur" : ""}`}>
                      <button type="button" aria-pressed={picked} onClick={() => onSel(toggleItem(sel, g.id, id))}>
                        <i />
                        {itemName(lang, id)}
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
