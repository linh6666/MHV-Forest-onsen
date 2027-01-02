import { useState, type ReactNode } from "react";
import { Compass, turnStyle } from "../map-tools";
import type { Lang } from "../types";
import EffectMap, { type EffectMapProps } from "./map";
import "./light-effects.css";

const NOTE: Record<Lang, string> = {
  vi: "Ảnh minh hoạ hiệu ứng · chương trình đèn do MHV lập trình",
  en: "Effect illustration · lighting programme by MHV",
  ko: "효과 예시 이미지 · 조명 프로그램: MHV",
};

export const LIGHTS_OFF: Record<Lang, string> = {
  vi: "Đèn mô hình đang tắt",
  en: "Model lights are off",
  ko: "모형 조명이 꺼져 있습니다",
};

type StageProps = EffectMapProps & {
  lang: Lang;
  title: string;
  desc: string;
  status: string; /* dòng trạng thái ở góc bản đồ và trên tiêu đề */
  active: boolean; /* đang có hiệu ứng hoặc chế độ chạy */
  children: ReactNode; /* các thẻ lựa chọn */
};

/* Khung chung của trang Hiệu ứng ánh sáng và Chế độ chiếu sáng: bản đồ tối bên trái, lựa chọn bên phải */
export default function Stage({ lang, title, desc, status, active, children, ...map }: StageProps) {
  const [turn, setTurn] = useState(0);

  return (
    <section className="zones effects">
      <div className="zones-map" style={turnStyle(turn)}>
        <EffectMap {...map} />
        <span className={`le-status${active ? " on" : ""}`} role="status">
          <i />
          {status}
        </span>
        <Compass lang={lang} turn={turn} onTurn={setTurn} />
        <span className="zones-caption">{NOTE[lang]}</span>
      </div>

      <div className="zones-info">
        <span className={`zones-chip${active ? " on" : ""}`}>{status}</span>
        <h2>{title}</h2>
        <p>{desc}</p>
        {children}
      </div>
    </section>
  );
}
