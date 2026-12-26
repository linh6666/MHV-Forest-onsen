import type { Lang, PageProps } from "../types";
import "./film.css";

/* Tự phát có tiếng: trình duyệt cho phép vì phim chỉ mở sau khi người dùng nhấp nút "Xem phim dự án" */
const VIDEO_URL = "https://www.youtube.com/embed/mq6pQgVI-Fc?autoplay=1";

const T: Record<Lang, { title: string; badge: string; close: string }> = {
  vi: {
    title: "Phim dự án",
    badge: "Đèn sa bàn: hiệu ứng Random theo âm thanh video",
    close: "Đóng phim",
  },
  en: {
    title: "Project film",
    badge: "Model lights: random effect following the video sound",
    close: "Close film",
  },
  ko: {
    title: "프로젝트 영상",
    badge: "모형 조명: 영상 사운드에 따른 랜덤 효과",
    close: "영상 닫기",
  },
};

/* Xem phim dự án — video phủ kín vùng ảnh */
export default function Film({ lang, onClose }: PageProps) {
  const t = T[lang];

  return (
    <section className="film">
      <iframe
        src={VIDEO_URL}
        title={t.title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <span className="film-badge">{t.badge}</span>
      <button type="button" className="film-x" onClick={onClose} aria-label={t.close} title={t.close}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </section>
  );
}
