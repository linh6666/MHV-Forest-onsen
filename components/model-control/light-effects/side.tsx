import type { Lang } from "../types";
import { EFFECTS, type EffectId } from "./data";

const T: Record<Lang, string> = { vi: "Hiệu ứng ánh sáng", en: "Light effects", ko: "조명 연출" };

type LightEffectsSideProps = {
  lang: Lang;
  effect: EffectId | null;
  onEffect: (effect: EffectId | null) => void;
};

/* Danh sách hiệu ứng trong cột menu */
export default function LightEffectsSide({ lang, effect, onEffect }: LightEffectsSideProps) {
  return (
    <div className="mc-sub zones-side">
      <h5>{T[lang]}</h5>
      {EFFECTS.map((e) => {
        const on = e.id === effect;
        return (
          <div key={e.id} className={`zones-item${on ? " on cur" : ""}`}>
            <div className="zones-row">
              <button type="button" aria-pressed={on} onClick={() => onEffect(on ? null : e.id)}>
                <i />
                {e.name[lang]}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
