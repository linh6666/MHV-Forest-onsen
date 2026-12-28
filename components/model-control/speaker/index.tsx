import { useCallback, useEffect, useState } from "react";
import NotificationExtension from "@/common/extension/NotificationExtension";
import { takeStart } from "../start";
import type { Lang } from "../types";
import { readableText, speak, stopSpeaking, whenVoicesReady } from "./speech";
import "./speaker.css";

const T: Record<Lang, Record<"on" | "off" | "started" | "none", string>> = {
  vi: {
    on: "Bật loa đọc",
    off: "Tắt loa đọc",
    started: "Đã bật loa đọc",
    none: "Máy này chưa có giọng đọc tiếng Việt",
  },
  en: {
    on: "Turn on read-aloud",
    off: "Turn off read-aloud",
    started: "Read-aloud is on",
    none: "This device has no English voice",
  },
  ko: {
    on: "읽어주기 켜기",
    off: "읽어주기 끄기",
    started: "읽어주기가 켜졌습니다",
    none: "이 기기에는 한국어 음성이 없습니다",
  },
};

const isLang = (x: string | undefined): x is Lang => x === "vi" || x === "en" || x === "ko";

type SpeakerProps = {
  lang: Lang;
  quiet: boolean;
  onStart: (lang: Lang) => string; /* vừa vào từ nút Bắt đầu, kèm ngôn ngữ đã chọn; trả về tên trang cần đọc */
};

/* Loa ở góc dưới bên trái: khi bật, bấm vào đâu thì đọc nội dung chỗ đó.
   quiet: đang xem phim, ẩn loa và ngừng đọc để không lẫn với tiếng phim */
export default function Speaker({ lang, quiet, onStart }: SpeakerProps) {
  const [on, setOn] = useState(true);
  const [warn, setWarn] = useState({ id: 0, open: false });
  const closeWarn = useCallback(() => setWarn((x) => ({ ...x, open: false })), []);
  const t = T[lang];
  const active = on && !quiet;

  useEffect(() => {
    if (!active) return;
    window.speechSynthesis?.getVoices(); /* gọi trước để trình duyệt nạp danh sách giọng */

    const read = (target: Element, text: string) => {
      /* Nút chọn ngôn ngữ mang lang riêng nên được đọc bằng đúng giọng của ngôn ngữ đó */
      const own = target.closest<HTMLElement>("[lang]")?.lang;
      if (text && !speak(text, isLang(own) ? own : lang)) setWarn((x) => ({ id: x.id + 1, open: true }));
    };
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && !e.target.closest(".mc-speaker")) read(e.target, readableText(e.target));
    };
    const onChange = (e: Event) => {
      if (e.target instanceof HTMLSelectElement) read(e.target, e.target.selectedOptions[0]?.text ?? "");
    };

    /* capture: lấy chữ trước khi trang đổi nội dung */
    document.addEventListener("click", onClick, true);
    document.addEventListener("change", onChange, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("change", onChange, true);
    };
  }, [active, lang]);

  useEffect(() => {
    if (!active) return;
    return stopSpeaking; /* tắt loa, mở phim hoặc rời trang thì ngừng đọc */
  }, [active]);

  /* Vừa vào từ nút Bắt đầu: đọc tên trang đầu tiên */
  useEffect(() => {
    let cancel = () => {};
    const timer = setTimeout(() => {
      const start = takeStart();
      if (!start) return;
      const title = onStart(start);
      if (!active) return;
      cancel = whenVoicesReady(() => {
        if (!speak(title, start)) setWarn((x) => ({ id: x.id + 1, open: true }));
      });
    }, 300);
    return () => {
      clearTimeout(timer);
      cancel();
    };
  }, [active, onStart]);

  if (quiet) return null;

  return (
    <div className="mc-speaker">
      <button
        type="button"
        className={on ? "on" : undefined}
        aria-pressed={on}
        aria-label={on ? t.off : t.on}
        title={on ? t.off : t.on}
        onClick={() => {
          setOn(!on);
          if (!on && !speak(t.started, lang)) setWarn({ id: warn.id + 1, open: true });
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
          {on ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" /> : <path d="M15.5 9.5l5 5M20.5 9.5l-5 5" />}
        </svg>
      </button>
      <NotificationExtension id={warn.id} message={warn.open ? t.none : null} onClose={closeWarn} />
    </div>
  );
}
