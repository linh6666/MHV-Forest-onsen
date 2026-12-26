import type { Lang, PageProps } from "../types";

const T: Record<Lang, { title: string; text: string }> = {
  vi: {
    title: "Loại hình sản phẩm",
    text: "Nội dung đang được cập nhật.",
  },
  en: {
    title: "Product types",
    text: "Content coming soon.",
  },
  ko: {
    title: "상품 유형",
    text: "콘텐츠 준비 중입니다.",
  },
};

/* 03 — Loại hình sản phẩm */
export default function Products({ lang }: PageProps) {
  const t = T[lang];

  return (
    <section className="mc-todo">
      <h2>{t.title}</h2>
      <p>{t.text}</p>
    </section>
  );
}
