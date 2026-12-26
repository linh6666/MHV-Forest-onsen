import type { Lang, PageProps } from "../types";

const T: Record<Lang, { title: string; text: string }> = {
  vi: {
    title: "Hiệu ứng ánh sáng",
    text: "Nội dung đang được cập nhật.",
  },
  en: {
    title: "Light effects",
    text: "Content coming soon.",
  },
  ko: {
    title: "조명 연출",
    text: "콘텐츠 준비 중입니다.",
  },
};

/* 05 — Hiệu ứng ánh sáng */
export default function LightEffects({ lang }: PageProps) {
  const t = T[lang];

  return (
    <section className="mc-todo">
      <h2>{t.title}</h2>
      <p>{t.text}</p>
    </section>
  );
}
