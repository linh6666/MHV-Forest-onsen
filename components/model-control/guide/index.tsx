import type { Lang, PageProps } from "../types";

const T: Record<Lang, { title: string; text: string }> = {
  vi: {
    title: "Hướng dẫn sử dụng",
    text: "Nội dung đang được cập nhật.",
  },
  en: {
    title: "User guide",
    text: "Content coming soon.",
  },
  ko: {
    title: "사용 안내",
    text: "콘텐츠 준비 중입니다.",
  },
};

/* 07 — Hướng dẫn sử dụng */
export default function Guide({ lang }: PageProps) {
  const t = T[lang];

  return (
    <section className="mc-todo">
      <h2>{t.title}</h2>
      <p>{t.text}</p>
    </section>
  );
}
