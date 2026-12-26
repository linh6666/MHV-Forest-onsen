import type { Lang } from "../types";

const T: Record<Lang, Record<"mode" | "one" | "many", string>> = {
  vi: { mode: "Kiểu chọn", one: "Đơn", many: "Nhiều" },
  en: { mode: "Selection mode", one: "Single", many: "Multi" },
  ko: { mode: "선택 방식", one: "단일", many: "다중" },
};

type ModeSwitchProps = { lang: Lang; multi: boolean; onMulti: (multi: boolean) => void };

/* Nút Đơn / Nhiều, dùng chung cho trang Phân khu và Loại hình sản phẩm */
export default function ModeSwitch({ lang, multi, onMulti }: ModeSwitchProps) {
  const t = T[lang];

  return (
    <div className="mc-seg" role="group" aria-label={t.mode}>
      <button
        type="button"
        className={multi ? undefined : "on"}
        aria-pressed={!multi}
        onClick={() => onMulti(false)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="12" cy="12" r="4.5" />
        </svg>
        {t.one}
      </button>
      <button
        type="button"
        className={multi ? "on" : undefined}
        aria-pressed={multi}
        onClick={() => onMulti(true)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="6" cy="12" r="3.5" />
          <circle cx="17" cy="6" r="3.5" />
          <circle cx="17" cy="18" r="3.5" />
        </svg>
        {t.many}
      </button>
    </div>
  );
}
