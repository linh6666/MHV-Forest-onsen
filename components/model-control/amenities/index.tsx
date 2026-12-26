import type { Lang, PageProps } from "../types";

const T: Record<Lang, { title: string; text: string }> = {
  vi: {
    title: "Tiện ích",
    text: "Nội dung đang được cập nhật.",
  },
  en: {
    title: "Amenities",
    text: "Content coming soon.",
  },
  ko: {
    title: "편의시설",
    text: "콘텐츠 준비 중입니다.",
  },
};

/* 04 — Tiện ích */
export default function Amenities({ lang }: PageProps) {
  const t = T[lang];

  return (
    <section className="mc-todo">
      <h2>{t.title}</h2>
      <p>{t.text}</p>
    </section>
  );
}
