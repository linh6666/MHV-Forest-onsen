import type { Lang } from "../types";
import { EFFECTS, type EffectId } from "./data";
import EffectMap from "./map";
import "./light-effects.css";

const T: Record<Lang, Record<"title" | "pick" | "running" | "off" | "desc" | "note", string>> = {
  vi: {
    title: "Hiệu ứng ánh sáng",
    pick: "Chọn hiệu ứng để chạy trên sa bàn",
    running: "Đang chạy",
    off: "Đèn mô hình đang tắt",
    desc: "5 hiệu ứng ánh sáng theo kịch bản MHV. Chọn một hiệu ứng để chạy trên sa bàn; màn hình hiển thị ảnh minh hoạ của hiệu ứng.",
    note: "Ảnh minh hoạ hiệu ứng · chương trình đèn do MHV lập trình",
  },
  en: {
    title: "Light effects",
    pick: "Choose an effect to run on the model",
    running: "Running",
    off: "Model lights are off",
    desc: "5 light effects scripted by MHV. Choose one to run on the model; the screen shows an illustration of the effect.",
    note: "Effect illustration · lighting programme by MHV",
  },
  ko: {
    title: "조명 연출",
    pick: "모형에서 실행할 효과를 선택하세요",
    running: "실행 중",
    off: "모형 조명이 꺼져 있습니다",
    desc: "MHV 시나리오에 따른 5가지 조명 효과. 효과를 선택하면 모형에서 실행되고 화면에는 예시 이미지가 표시됩니다.",
    note: "효과 예시 이미지 · 조명 프로그램: MHV",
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
  const status = !lightsOn ? t.off : current ? `${t.running}: ${current.name[lang]}` : t.pick;

  return (
    <section className="zones effects">
      <div className="zones-map">
        <EffectMap label={status} effect={running ? effect : null} />
        <span className={`le-status${running ? " on" : ""}`} role="status">
          <i />
          {status}
        </span>
        <span className="zones-north" aria-hidden>
          N
        </span>
        <span className="zones-caption">{t.note}</span>
      </div>

      <div className="zones-info">
        <span className={`zones-chip${running ? " on" : ""}`}>{status}</span>
        <h2>{t.title}</h2>
        <p>{t.desc}</p>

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
      </div>
    </section>
  );
}
