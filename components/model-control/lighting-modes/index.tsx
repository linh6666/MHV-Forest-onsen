import { useCallback, useState, type ReactNode } from "react";
import { EFFECTS } from "../light-effects/data";
import Stage, { LIGHTS_OFF } from "../light-effects/stage";
import type { Lang } from "../types";
import { MODES, type ModeId } from "./data";
import "./lighting-modes.css";

const T: Record<Lang, Record<"title" | "pick" | "desc", string>> = {
  vi: {
    title: "Chế độ chiếu sáng",
    pick: "Chọn chế độ chiếu sáng",
    desc: "3 chế độ chiếu sáng theo kịch bản MHV: Sáng tắt toàn bộ đèn, Chiều chạy liên tiếp 5 hiệu ứng, Tối bật toàn bộ đèn.",
  },
  en: {
    title: "Lighting modes",
    pick: "Choose a lighting mode",
    desc: "3 lighting modes scripted by MHV: Day turns all lights off, Dusk runs all 5 effects in a row, Night turns all lights on.",
  },
  ko: {
    title: "조명 모드",
    pick: "조명 모드를 선택하세요",
    desc: "MHV 시나리오에 따른 3가지 조명 모드: 낮은 모든 조명을 끄고, 저녁은 5가지 효과를 연속 실행하며, 밤은 모든 조명을 켭니다.",
  },
};

const ICONS: Record<ModeId, ReactNode> = {
  day: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" />
    </>
  ),
  dusk: <path d="M2 18.5h20M6.5 18.5a5.5 5.5 0 0 1 11 0M12 7v2.5M4.6 10.6l1.7 1.7M19.4 10.6l-1.7 1.7" />,
  night: <path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11z" />,
};

type LightingModesProps = {
  lang: Lang;
  mode: ModeId | null;
  onMode: (mode: ModeId | null) => void;
  lightsOn: boolean; /* nút ON/OFF Đèn mô hình */
};

/* 08 — Chế độ chiếu sáng: Sáng, Chiều, Tối; bấm lại chế độ đang chọn để bỏ chọn */
export default function LightingModes({ lang, mode, onMode, lightsOn }: LightingModesProps) {
  /* Chế độ Chiều: hiệu ứng thứ mấy đang chạy, hết một vòng thì sang hiệu ứng kế tiếp */
  const [turn, setTurn] = useState(0);
  const nextEffect = useCallback(() => setTurn((n) => (n + 1) % EFFECTS.length), []);

  /* Chọn lại chế độ thì chuỗi 5 hiệu ứng chạy từ đầu */
  const [turnOf, setTurnOf] = useState(mode);
  if (turnOf !== mode) {
    setTurnOf(mode);
    setTurn(0);
  }

  const t = T[lang];
  const current = MODES.find((m) => m.id === mode);
  const effect = lightsOn && mode === "dusk" ? EFFECTS[turn] : null;

  let status = t.pick;
  if (current) status = `${current.name[lang]} · ${effect ? effect.name[lang] : current.desc[lang]}`;
  if (!lightsOn) status = LIGHTS_OFF[lang];

  return (
    <Stage
      lang={lang}
      title={t.title}
      desc={t.desc}
      status={status}
      active={lightsOn && Boolean(mode)}
      effect={effect?.id ?? null}
      allOn={lightsOn && mode === "night"}
      onLoop={nextEffect}
    >
      {MODES.map((m) => {
        const on = m.id === mode;
        return (
          <button
            key={m.id}
            type="button"
            className={`mode-card${on ? " on" : ""}`}
            aria-pressed={on}
            onClick={() => onMode(on ? null : m.id)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              {ICONS[m.id]}
            </svg>
            <b>{m.name[lang]}</b>
            <em>{m.desc[lang]}</em>
          </button>
        );
      })}
    </Stage>
  );
}
