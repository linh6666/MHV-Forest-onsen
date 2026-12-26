import type { Lang } from "../types";
import { TYPE_NAMES, ZONES, goTo, setMulti, type TypeId, type ZoneSelection } from "./data";

const T: Record<Lang, Record<"back" | "title" | "pick" | "mode" | "one" | "many", string>> = {
  vi: { back: "Quay lại", title: "Phân khu", pick: "Chọn loại hình", mode: "Kiểu chọn", one: "Đơn", many: "Nhiều" },
  en: { back: "Back", title: "Zones", pick: "Choose a type", mode: "Selection mode", one: "Single", many: "Multi" },
  ko: { back: "뒤로", title: "구역", pick: "상품 유형 선택", mode: "선택 방식", one: "단일", many: "다중" },
};

type ZonesHeadProps = {
  lang: Lang;
  sel: ZoneSelection;
  onSel: (sel: ZoneSelection) => void;
  onBack: () => void;
};

/* Phần đầu trang Phân khu, đặt trong thanh công cụ */
export default function ZonesHead({ lang, sel, onSel, onBack }: ZonesHeadProps) {
  const t = T[lang];
  const zone = ZONES.find((z) => z.id === sel.view?.zone);
  const typeId = sel.view?.id;

  return (
    <>
      <div className="zones-head">
        <button type="button" onClick={onBack}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M15 5l-7 7 7 7" />
          </svg>
          {t.back}
        </button>
        {zone ? (
          <>
            <select
              aria-label={t.title}
              value={zone.id}
              onChange={(e) => {
                /* Đang xem loại hình thì giữ loại hình đó nếu zone mới cũng có */
                const next = ZONES.find((z) => z.id === Number(e.target.value));
                if (!next) return;
                const same = next.types.some((x) => x.id === typeId);
                onSel(goTo(sel, next.id, same ? typeId : undefined));
              }}
            >
              {ZONES.map((z) => (
                <option key={z.id} value={z.id}>
                  Zone {z.id}
                </option>
              ))}
            </select>
            <select
              aria-label={t.pick}
              value={typeId ?? ""}
              onChange={(e) => {
                const id = e.target.value as TypeId | "";
                onSel(goTo(sel, zone.id, id || undefined));
              }}
            >
              <option value="">{t.pick}</option>
              {zone.types.map((type) => (
                <option key={type.id} value={type.id}>
                  {TYPE_NAMES[lang][type.id]}
                </option>
              ))}
            </select>
          </>
        ) : (
          <>
            <i>02</i>
            <h1>{t.title}</h1>
          </>
        )}
      </div>

      <div className="mc-seg" role="group" aria-label={t.mode}>
        <button
          type="button"
          className={sel.multi ? undefined : "on"}
          aria-pressed={!sel.multi}
          onClick={() => onSel(setMulti(sel, false))}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="12" cy="12" r="4.5" />
          </svg>
          {t.one}
        </button>
        <button
          type="button"
          className={sel.multi ? "on" : undefined}
          aria-pressed={sel.multi}
          onClick={() => onSel(setMulti(sel, true))}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="6" cy="12" r="3.5" />
            <circle cx="17" cy="6" r="3.5" />
            <circle cx="17" cy="18" r="3.5" />
          </svg>
          {t.many}
        </button>
      </div>
    </>
  );
}
