import type { CSSProperties } from "react";
import Fx from "../fx";
import type { Lang } from "../types";
import { IMG_H, IMG_W, PINS, PIN_NAMES } from "./pins";

const T: Record<Lang, { k: string; p: string; stats: string[] }> = {
  vi: {
    k: "Hưng Yên · Việt Nam",
    p: "Cả đô thị như một “Cung điện hiện đại” — mái hiên, tường bao, sân trong và vườn của kiến trúc cung đình được chuyển hoá thành trật tự đô thị mới, mang hồn vương triều Trần giữa lòng Hưng Yên.",
    stats: ["Phân khu", "Làng chủ đề", "Hecta", "Căn thấp tầng", "Landmark Tower"],
  },
  en: {
    k: "Hung Yen · Vietnam",
    p: "A whole city composed like a “modern Cung điện” — palace eaves, walls, courtyards and gardens translated into a new urban order, carrying the spirit of the Trần dynasty into Hung Yen.",
    stats: ["Zones", "Themed villages", "Hectares", "Low-rise units", "Landmark Tower"],
  },
  ko: {
    k: "흥옌 · 베트남",
    p: "도시 전체를 ‘현대의 궁전’처럼 구성했습니다 — 궁궐 건축의 처마, 담장, 안뜰과 정원을 새로운 도시 질서로 옮겨 흥옌의 중심에 쩐 왕조의 정신을 담았습니다.",
    stats: ["구역", "테마 빌리지", "헥타르", "저층 세대", "랜드마크 타워"],
  },
};

/* Trên điện thoại: nhãn sát mép quay vào trong, nhãn trung tâm thương mại lùi sang trái để không bị ghim bên cạnh che */
const EDGE: Record<string, string> = { lt1: " edge-l", th: " edge-l", lt2: " edge-r", mall: " edge-m" };

/* Đoạn giới thiệu dự án, dùng lại ở cột menu trang Hướng dẫn */
export const introText = (lang: Lang) => T[lang].p;

const STATS = ["04", "04", "96", "1.402", "25F"];

type IntroduceProps = {
  lang: Lang;
  pin: string | null;
  onPin: (id: string | null) => void;
};

/* 01 — Giới thiệu dự án: điểm ghim trên ảnh phối cảnh và khối giới thiệu */
export default function Introduce({ lang, pin, onPin }: IntroduceProps) {
  const t = T[lang];

  return (
    <>
      <div className="mc-abox pins">
        {PINS.map(([id, x, y, dir]) => (
          <button
            key={id}
            type="button"
            className={`mc-pin ${dir}${EDGE[id] ?? ""}${pin === id ? " on" : ""}`}
            style={{ left: `${(x / IMG_W) * 100}%`, top: `${(y / IMG_H) * 100}%` } as CSSProperties}
            aria-pressed={pin === id}
            onClick={() => onPin(pin === id ? null : id)}
          >
            <span>{PIN_NAMES[lang][id]}</span>
          </button>
        ))}
      </div>

      <section className="mc-cap" key={lang}>
        <div className="mc-k">{t.k}</div>
        <h1 className="mc-ttl">
          <Fx kind="word" label="FO;RES Starlake" />
        </h1>
        <p>{t.p}</p>
        <div className="mc-stats">
          {STATS.map((v, i) => (
            <div className="mc-stat" key={i} data-read>
              <b>{v}</b>
              <span>{t.stats[i]}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
