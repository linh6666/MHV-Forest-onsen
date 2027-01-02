import { useEffect, useState } from "react";
import { MAP_H, MAP_VIEW, MAP_W } from "../zones/data";
import { EFFECTS, LAMPS, type EffectId, type Lamp } from "./data";

export type EffectMapProps = {
  effect: EffectId | null; /* hiệu ứng đang chạy */
  allOn?: boolean; /* bật toàn bộ đèn, không chạy hiệu ứng */
  onLoop?: () => void; /* gọi khi hiệu ứng chạy hết một vòng */
};

function Lamps({ name = "", isLit }: { name?: string; isLit: (lamp: Lamp) => boolean }) {
  return (
    <g className={`le-lamps ${name}`}>
      {LAMPS.map((l) => (
        <path
          key={l.key}
          d={l.d}
          fillRule="evenodd"
          className={`${l.axis ? "axis" : (l.group ?? "building")}${isLit(l) ? " lit" : ""}`}
        />
      ))}
    </g>
  );
}

/* Lớp đèn đang chạy; đặt key theo hiệu ứng để mỗi lần đổi thì chạy lại từ đầu */
function RunningLamps({ effect, onLoop }: { effect: EffectId; onLoop?: () => void }) {
  const [step, setStep] = useState(0);
  const run = EFFECTS.find((e) => e.id === effect) ?? EFFECTS[0];

  useEffect(() => {
    let next = 0;
    const timer = setInterval(() => {
      next = (next + 1) % run.steps;
      setStep(next);
      if (next === 0) onLoop?.();
    }, run.ms);
    return () => clearInterval(timer);
  }, [run, onLoop]);

  return <Lamps name={effect} isLit={(l) => run.isLit(l, step)} />;
}

/* Mặt bằng tối, đèn sáng theo hiệu ứng hoặc chế độ đang chọn */
export default function EffectMap({ effect, allOn, onLoop }: EffectMapProps) {
  return (
    <svg viewBox={MAP_VIEW} preserveAspectRatio="xMidYMid meet" aria-hidden>
      <g className="map-spin">
        <image href="/img/light-effects/masterplan.png" width={MAP_W} height={MAP_H} />
        {allOn && <Lamps isLit={(l) => !l.axis} />}
        {effect && <RunningLamps key={effect} effect={effect} onLoop={onLoop} />}
      </g>
    </svg>
  );
}
