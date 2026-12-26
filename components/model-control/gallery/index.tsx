import type { Lang, PageProps } from "../types";

const T: Record<Lang, { title: string; text: string }> = {
  vi: {
    title: "Thư viện",
    text: "Nội dung đang được cập nhật.",
  },
  en: {
    title: "Gallery",
    text: "Content coming soon.",
  },
  ko: {
    title: "갤러리",
    text: "콘텐츠 준비 중입니다.",
  },
};

/* 06 — Thư viện */
export default function Gallery({ lang }: PageProps) {
  const t = T[lang];

  return (
    <section className="mc-todo">
      <h2>{t.title}</h2>
      <p>{t.text}</p>
    </section>
  );
}
