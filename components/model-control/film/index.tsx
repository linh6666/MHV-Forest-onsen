import type { Lang, PageProps } from "../types";

const T: Record<Lang, { title: string; text: string }> = {
  vi: {
    title: "Xem phim dự án",
    text: "Nội dung đang được cập nhật.",
  },
  en: {
    title: "Watch the film",
    text: "Content coming soon.",
  },
  ko: {
    title: "프로젝트 영상 보기",
    text: "콘텐츠 준비 중입니다.",
  },
};

/* Xem phim dự án */
export default function Film({ lang }: PageProps) {
  const t = T[lang];

  return (
    <section className="mc-todo">
      <h2>{t.title}</h2>
      <p>{t.text}</p>
    </section>
  );
}
