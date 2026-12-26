import type { Lang, PageProps } from "../types";

const T: Record<Lang, { title: string; text: string }> = {
  vi: {
    title: "Phân khu",
    text: "Nội dung đang được cập nhật.",
  },
  en: {
    title: "Zones",
    text: "Content coming soon.",
  },
  ko: {
    title: "구역",
    text: "콘텐츠 준비 중입니다.",
  },
};

/* 02 — Phân khu */
export default function Zones({ lang }: PageProps) {
  const t = T[lang];

  return (
    <section className="mc-todo">
      <h2>{t.title}</h2>
      <p>{t.text}</p>
    </section>
  );
}
