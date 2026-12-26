import { useEffect, useState } from "react";
import { MAP_H, MAP_W } from "../zones/data";
import { EFFECTS, LAMPS, type EffectId } from "./data";

/* Lớp đèn đang chạy; đặt key theo hiệu ứng để mỗi lần đổi thì chạy lại từ đầu */
function Lamps({ effect }: { effect: EffectId }) {
  const [step, setStep] = useState(0);
  const run = EFFECTS.find((e) => e.id === effect) ?? EFFECTS[0];

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => (s + 1) % run.steps), run.ms);
    return () => clearInterval(timer);
  }, [run]);

  return (
    <g className={`le-lamps ${effect}`}>
      {LAMPS.map((l) => (
        <path
          key={l.key}
          d={l.d}
          fillRule="evenodd"
          className={`${l.axis ? "axis" : (l.group ?? "building")}${run.isLit(l, step) ? " lit" : ""}`}
        />
      ))}
    </g>
  );
}

/* Mặt bằng tối, đèn sáng theo hiệu ứng đang chọn */
export default function EffectMap({ label, effect }: { label: string; effect: EffectId | null }) {
  return (
    <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <image href="/img/light-effects/masterplan.png" width={MAP_W} height={MAP_H} />
      {effect && <Lamps key={effect} effect={effect} />}
    </svg>
  );
}
