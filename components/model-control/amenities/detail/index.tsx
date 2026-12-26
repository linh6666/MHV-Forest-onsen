import Image from "next/image";
import type { Lang } from "../../types";
import { ITEM_INFO, itemName, openView, type AmenitySelection, type Group } from "../data";

const T: Record<Lang, string> = { vi: "Tiện ích", en: "Amenities", ko: "편의시설" };

type AmenityDetailProps = {
  lang: Lang;
  group: Group;
  sel: AmenitySelection;
  onSel: (sel: AmenitySelection) => void;
};

/* Cột thông tin của một nhóm tiện ích; bấm một hạng mục thì mở trang riêng của hạng mục đó */
export default function AmenityDetail({ lang, group, sel, onSel }: AmenityDetailProps) {
  return (
    <div className="zones-info amen-detail">
      <small>{T[lang]}</small>
      <h2>{group.name[lang]}</h2>
      {group.desc && <p>{group.desc[lang]}</p>}

      {group.items.map((id) => {
        const thumb = ITEM_INFO[id]?.thumb;
        const on = sel.items.includes(id);
        return (
          <button
            key={id}
            type="button"
            className={`amen-item${on ? " on" : ""}`}
            aria-pressed={on}
            onClick={() => onSel(openView(sel, group.id, id))}
          >
            <span className="pic">{thumb && <Image src={thumb} alt="" fill sizes="120px" />}</span>
            <b>{itemName(lang, id)}</b>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}
