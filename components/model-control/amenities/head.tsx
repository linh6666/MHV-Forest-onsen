import type { Lang } from "../types";
import ModeSwitch from "../zones/mode";
import { GROUPS, goTo, itemName, setMulti, type AmenitySelection, type ItemId } from "./data";

const T: Record<Lang, Record<"back" | "title" | "pick", string>> = {
  vi: { back: "Quay lại", title: "Tiện ích", pick: "Chọn hạng mục" },
  en: { back: "Back", title: "Amenities", pick: "Choose an item" },
  ko: { back: "뒤로", title: "편의시설", pick: "항목 선택" },
};

type AmenitiesHeadProps = {
  lang: Lang;
  sel: AmenitySelection;
  onSel: (sel: AmenitySelection) => void;
  onBack: () => void;
};

/* Phần đầu trang Tiện ích, đặt trong thanh công cụ */
export default function AmenitiesHead({ lang, sel, onSel, onBack }: AmenitiesHeadProps) {
  const t = T[lang];
  const group = GROUPS.find((g) => g.id === sel.view?.group);

  return (
    <>
      <div className="zones-head">
        <button type="button" onClick={onBack}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M15 5l-7 7 7 7" />
          </svg>
          {t.back}
        </button>
        {group ? (
          <>
            <select
              aria-label={t.title}
              value={group.id}
              onChange={(e) => {
                const next = GROUPS.find((g) => g.id === e.target.value);
                if (next) onSel(goTo(sel, next.id));
              }}
            >
              {GROUPS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name[lang]}
                </option>
              ))}
            </select>
            {group.items.length > 0 && (
              <select
                aria-label={t.pick}
                value={sel.view?.item ?? ""}
                onChange={(e) => onSel(goTo(sel, group.id, (e.target.value as ItemId) || undefined))}
              >
                <option value="">{t.pick}</option>
                {group.items.map((id) => (
                  <option key={id} value={id}>
                    {itemName(lang, id)}
                  </option>
                ))}
              </select>
            )}
          </>
        ) : (
          <>
            <i>04</i>
            <h1>{t.title}</h1>
          </>
        )}
      </div>

      <ModeSwitch lang={lang} multi={sel.multi} onMulti={(multi) => onSel(setMulti(sel, multi))} />
    </>
  );
}
