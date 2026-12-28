"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { markStart } from "../model-control/start";
import "./landing.css";

/* ---------- Ngôn ngữ ---------- */
const LANGUAGES = [
  { code: "vi", label: "Tiếng Việt", start: "Bắt đầu" },
  { code: "en", label: "English", start: "Start" },
  { code: "ko", label: "한국어", start: "시작" },
] as const;

type LangCode = (typeof LANGUAGES)[number]["code"];

/* ---------- Màn hình chào (trang "/"): bấm "Bắt đầu" để vào trang /model-control ----------
   Kích thước, vị trí và hiệu ứng nằm trong landing.css. */
const NEXT_PAGE = "/model-control";

export default function Landing() {
  const router = useRouter();
  const [lang, setLang] = useState<LangCode>("vi");
  const [leaving, setLeaving] = useState(false);
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  // Khoá cuộn trang phía sau khi màn hình chào đang hiện (không lộ thanh cuộn)
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    // Tải trước trang model-control để chuyển trang tức thì
    router.prefetch(NEXT_PAGE);
    return () => {
      html.style.overflow = prev;
      // Next.js giữ lại trạng thái trang khi rời đi: đặt lại để lần quay về
      // (vd. bấm "Thoát" ở model-control) màn hình chào hiện ra bình thường
      setLeaving(false);
    };
  }, [router]);

  function handleStart() {
    setLeaving(true);
    markStart(lang); // trang model-control mở đúng ngôn ngữ này và đọc tên trang
    window.speechSynthesis?.getVoices(); // nạp sẵn giọng đọc
    // Chạy hiệu ứng thoát (1,1 giây) rồi chuyển sang trang model-control
    setTimeout(() => router.push(NEXT_PAGE), 1100);
  }

  return (
    <div id="splash" className={`splash ${leaving ? "go" : ""}`} inert={leaving}>
      {/* Ảnh nền */}
      <div id="sbox" className="sbox">
        <div className="slay">
          <Image src="/img/img_1.jpg" alt="" fill preload sizes="(min-aspect-ratio: 3/2) 100vw, 150dvh" className="object-cover" />
        </div>
      </div>

      {/* Lớp phủ bầu trời */}
      <div className="sky" aria-hidden="true" />

      {/* Logo: tô bằng dải màu chạy ngang, cắt theo hình logo (logo1 khi màn hình rộng, logo2 khi hẹp) */}
      <h1 className="stnm" id="stn" aria-label="FO;RES Starlake">
        <span className="fx" aria-hidden="true">
          <i className="tx" />
        </span>
      </h1>

      {/* Nút bắt đầu + chọn ngôn ngữ */}
      <div className="sin">
        <button id="bStart" type="button" onClick={handleStart}>
          <span data-i="start">{current.start}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>

        <div className="slang" role="group" aria-label="Ngôn ngữ">
          {LANGUAGES.map((l) => {
            const active = l.code === lang;
            return (
              <button
                key={l.code}
                type="button"
                data-l={l.code}
                lang={l.code}
                aria-pressed={active}
                className={active ? "on" : undefined}
                onClick={() => setLang(l.code)}
              >
                {l.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
