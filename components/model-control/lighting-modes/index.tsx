import type { Lang, PageProps } from "../types";

const T: Record<Lang, { title: string; text: string }> = {
  vi: {
    title: "Chế độ chiếu sáng",
    text: "Nội dung đang được cập nhật.",
  },
  en: {
    title: "Lighting modes",
    text: "Content coming soon.",
  },
  ko: {
    title: "조명 모드",
    text: "콘텐츠 준비 중입니다.",
  },
};

/* 08 — Chế độ chiếu sáng */
export default function LightingModes({ lang }: PageProps) {
  const t = T[lang];

  return (
    <section className="mc-todo">
      <h2>{t.title}</h2>
      <p>{t.text}</p>
    </section>
  );
}
