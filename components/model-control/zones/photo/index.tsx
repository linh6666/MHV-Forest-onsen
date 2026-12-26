import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import type { Lang } from "../../types";
import "./photo.css";

const T: Record<Lang, Record<"close" | "prev" | "next", string>> = {
  vi: { close: "Đóng", prev: "Ảnh trước", next: "Ảnh sau" },
  en: { close: "Close", prev: "Previous image", next: "Next image" },
  ko: { close: "닫기", prev: "이전 이미지", next: "다음 이미지" },
};

type PhotoViewProps = {
  lang: Lang;
  caption: string;
  photos?: string[];
  index?: number;
  onIndex?: (index: number) => void;
  onClose: () => void;
  children?: ReactNode; /* nội dung khác thay cho ảnh, ví dụ bản đồ */
};

/* Xem ảnh lớn: phủ vùng bên trái, cột menu vẫn dùng được.
   Đóng bằng nút X, phím Esc hoặc nhấn ra ngoài ảnh; đổi ảnh bằng nút hoặc phím mũi tên */
export default function PhotoView({
  lang,
  caption,
  photos = [],
  index = 0,
  onIndex,
  onClose,
  children,
}: PhotoViewProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const t = T[lang];
  const count = photos.length;
  const src = photos[index];
  const many = count > 1 && onIndex;
  const step = (by: number) => onIndex?.((index + by + count) % count);

  useEffect(() => {
    const before = document.activeElement;
    closeRef.current?.focus();
    return () => {
      if (before instanceof HTMLElement) before.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      /* Modal Quản trị đang mở thì bàn phím dành cho modal đó */
      if (document.querySelector("dialog[open]")) return;
      if (e.key === "Escape") onClose();
      if (count < 2) return;
      if (e.key === "ArrowLeft") onIndex?.((index - 1 + count) % count);
      if (e.key === "ArrowRight") onIndex?.((index + 1) % count);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [count, index, onClose, onIndex]);

  return (
    <div
      className="photo-view"
      role="dialog"
      aria-label={caption}
      onClick={(e) => {
        /* Chỉ đóng khi nhấn vào nền, không phải ảnh hay nút */
        if (!(e.target as Element).closest("img, svg, button")) onClose();
      }}
    >
      <div className="frame">
        {children ?? (src && <Image key={src} src={src} alt={caption} width={1624} height={1081} sizes="80vw" />)}
      </div>

      <span aria-live="polite">
        {many && `${String(index + 1).padStart(2, "0")} / ${count} · `}
        {caption}
      </span>

      {many && (
        <>
          <button type="button" className="prev" onClick={() => step(-1)} aria-label={t.prev} title={t.prev}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className="next" onClick={() => step(1)} aria-label={t.next} title={t.next}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      <button ref={closeRef} type="button" className="close" onClick={onClose} aria-label={t.close} title={t.close}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}
