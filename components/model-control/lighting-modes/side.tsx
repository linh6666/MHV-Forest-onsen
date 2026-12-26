import type { Lang } from "../types";
import { MODES, type ModeId } from "./data";

const T: Record<Lang, string> = { vi: "Chế độ chiếu sáng", en: "Lighting modes", ko: "조명 모드" };

type LightingModesSideProps = {
  lang: Lang;
  mode: ModeId | null;
  onMode: (mode: ModeId | null) => void;
};

/* Danh sách chế độ trong cột menu */
export default function LightingModesSide({ lang, mode, onMode }: LightingModesSideProps) {
  return (
    <div className="mc-sub zones-side">
      <h5>{T[lang]}</h5>
      {MODES.map((m) => {
        const on = m.id === mode;
        return (
          <div key={m.id} className={`zones-item${on ? " on" : ""}`}>
            <div className="zones-row">
              <button type="button" aria-pressed={on} onClick={() => onMode(on ? null : m.id)}>
                <i />
                {m.name[lang]}
                <small>{m.desc[lang]}</small>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
