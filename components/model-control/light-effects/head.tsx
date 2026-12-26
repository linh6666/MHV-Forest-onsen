import type { Lang } from "../types";

const T: Record<Lang, { back: string; title: string }> = {
  vi: { back: "Quay lại", title: "Hiệu ứng ánh sáng" },
  en: { back: "Back", title: "Light effects" },
  ko: { back: "뒤로", title: "조명 연출" },
};

/* Phần đầu trang Hiệu ứng ánh sáng, đặt trong thanh công cụ */
export default function LightEffectsHead({ lang, onBack }: { lang: Lang; onBack: () => void }) {
  const t = T[lang];

  return (
    <div className="zones-head">
      <button type="button" onClick={onBack}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M15 5l-7 7 7 7" />
        </svg>
        {t.back}
      </button>
      <i>05</i>
      <h1>{t.title}</h1>
    </div>
  );
}
