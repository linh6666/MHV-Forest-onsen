import type { Lang } from "../types";
import { EFFECTS, type EffectId } from "./data";
import Stage, { LIGHTS_OFF } from "./stage";

const T: Record<Lang, Record<"title" | "pick" | "running" | "desc", string>> = {
  vi: {
    title: "Hiệu ứng ánh sáng",
    pick: "Chọn hiệu ứng để chạy trên sa bàn",
    running: "Đang chạy",
    desc: "5 hiệu ứng ánh sáng theo kịch bản MHV. Chọn một hiệu ứng để chạy trên sa bàn; màn hình hiển thị ảnh minh hoạ của hiệu ứng.",
  },
  en: {
    title: "Light effects",
    pick: "Choose an effect to run on the model",
    running: "Running",
    desc: "5 light effects scripted by MHV. Choose one to run on the model; the screen shows an illustration of the effect.",
  },
  ko: {
    title: "조명 연출",
    pick: "모형에서 실행할 효과를 선택하세요",
    running: "실행 중",
    desc: "MHV 시나리오에 따른 5가지 조명 효과. 효과를 선택하면 모형에서 실행되고 화면에는 예시 이미지가 표시됩니다.",
  },
};

type LightEffectsProps = {
  lang: Lang;
  effect: EffectId | null;
  onEffect: (effect: EffectId | null) => void;
  lightsOn: boolean; /* nút ON/OFF Đèn mô hình */
};

/* 05 — Hiệu ứng ánh sáng: chọn một hiệu ứng thì bản đồ chạy minh hoạ, bấm lại để dừng */
export default function LightEffects({ lang, effect, onEffect, lightsOn }: LightEffectsProps) {
  const t = T[lang];
  const current = EFFECTS.find((e) => e.id === effect);
  const running = lightsOn && Boolean(current);
  const status = !lightsOn ? LIGHTS_OFF[lang] : current ? `${t.running}: ${current.name[lang]}` : t.pick;

  return (
    <Stage
      lang={lang}
      title={t.title}
      desc={t.desc}
      status={status}
      active={running}
      effect={running ? effect : null}
    >
      {EFFECTS.map((e, i) => {
        const on = e.id === effect;
        return (
          <button
            key={e.id}
            type="button"
            className={`le-card${on ? " on" : ""}`}
            aria-pressed={on}
            onClick={() => onEffect(on ? null : e.id)}
          >
            <i>
              <span>{String(i + 1).padStart(2, "0")}</span>
            </i>
            <span className="txt">
              <b>{e.name[lang]}</b>
              <em>{e.desc[lang]}</em>
            </span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        );
      })}
    </Stage>
  );
}
