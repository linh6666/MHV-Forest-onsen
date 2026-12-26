import type { Lang } from "../types";
import { TYPE_NAMES, ZONES, countLabel, hasType, toggleOpen, toggleType, toggleZone, type ZoneSelection } from "./data";

const T: Record<Lang, { title: string; hint: string; multi: string; list: string }> = {
  vi: { title: "Phân khu", hint: "Chọn một zone để xem các loại hình trong zone.", multi: "Chế độ Nhiều: chạm để bật/tắt từng mục.", list: "Mở/đóng loại hình" },
  en: { title: "Zones", hint: "Select a zone to see its product types.", multi: "Multi mode: tap to turn each item on or off.", list: "Show/hide types" },
  ko: { title: "구역", hint: "구역을 선택하면 해당 상품 유형을 볼 수 있습니다.", multi: "다중 모드: 항목을 눌러 켜거나 끄세요.", list: "유형 열기/닫기" },
};

type ZonesSideProps = {
  lang: Lang;
  sel: ZoneSelection;
  onSel: (sel: ZoneSelection) => void;
};

/* Danh sách zone trong cột menu: bấm tên để chọn zone, bấm mũi tên để chỉ mở/đóng loại hình */
export default function ZonesSide({ lang, sel, onSel }: ZonesSideProps) {
  const t = T[lang];

  return (
    <div className="mc-sub zones-side">
      <h5>{t.title}</h5>
      {ZONES.map((z) => {
        const on = sel.ids.includes(z.id);
        const open = sel.open === z.id;
        return (
          <div key={z.id} className={`zones-item${on ? " on" : ""}${open ? " open" : ""}`}>
            <div className="zones-row">
              <button type="button" aria-pressed={on} onClick={() => onSel(toggleZone(sel, z.id))}>
                <i />
                Zone {z.id}
              </button>
              <button
                type="button"
                className="arrow"
                aria-expanded={open}
                aria-label={`${t.list} — Zone ${z.id}`}
                onClick={() => onSel(toggleOpen(sel, z.id))}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M5 9l7 7 7-7" />
                </svg>
              </button>
            </div>
            {open && (
              <ul>
                {z.types.map((type) => {
                  const picked = hasType(sel, z.id, type.id);
                  const cur = sel.view?.zone === z.id && sel.view.id === type.id;
                  return (
                    <li key={type.id} className={`${picked ? "on" : ""}${cur ? " cur" : ""}`}>
                      <button type="button" aria-pressed={picked} onClick={() => onSel(toggleType(sel, z.id, type.id))}>
                        <i />
                        {TYPE_NAMES[lang][type.id]}
                        <small>{countLabel(lang, type)}</small>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
      <p className="mc-hint">{sel.multi ? t.multi : t.hint}</p>
    </div>
  );
}
