"use client";

import Image from "next/image";
import { useState } from "react";

/* ---------- Ngôn ngữ ---------- */
const LANGUAGES = [
  { code: "vi", label: "Tiếng Việt", start: "Bắt đầu" },
  { code: "en", label: "English", start: "Start" },
  { code: "ko", label: "한국어", start: "시작" },
] as const;

type LangCode = (typeof LANGUAGES)[number]["code"];

/* ---------- Màn hình chào (phủ toàn màn hình, bấm "Bắt đầu" để vào bản đồ) ---------- */
export default function Landing({ onStart }: { onStart: () => void }) {
  const [lang, setLang] = useState<LangCode>("vi");
  const [leaving, setLeaving] = useState(false);
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  function handleStart() {
    setLeaving(true);
    // Đợi hiệu ứng mờ dần xong rồi mới gỡ màn hình chào
    setTimeout(onStart, 500);
  }

  return (
    <div
      id="splash"
      className={`splash fixed inset-0 z-50 overflow-hidden bg-[#0b2a2f] transition-opacity duration-500 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Ảnh nền: .sbox phủ kín màn hình (object-cover thay cho width/height/left tính bằng px) */}
      <div id="sbox" className="sbox absolute inset-0">
        <div className="slay absolute inset-0">
          <Image src="/img/img_1.jpg" alt="" fill preload sizes="100vw" className="object-cover" />
        </div>
      </div>

      {/* .sky: lớp phủ bầu trời tối xanh phía trên, đáy hơi tối để nút và chữ dễ đọc */}
      <div
        className="sky absolute inset-0 bg-[linear-gradient(to_bottom,rgb(11_42_47/0.85),rgb(11_42_47/0.35)_45%,rgb(11_42_47/0.1)_70%,rgb(0_0_0/0.4))]"
        aria-hidden="true"
      />

      {/* Logo dự án: h1.stnm#stn > span.fx > i.tx > logo.
          Màn hình từ 1543px trở lên dùng logo ngang (logo1), nhỏ hơn dùng logo dọc (logo2).
          Bản "-light" là bản sao đã tô màu sáng để nổi trên nền trời tối.
          Logo 2 giới hạn theo chiều cao màn hình (dvh) để không đè lên nút khi màn hình thấp (điện thoại xoay ngang). */}
      <h1
        id="stn"
        aria-label="FO;RES Starlake"
        className="stnm absolute inset-x-0 top-[6%] flex animate-[landing-in_0.9s_ease-out_both] justify-center px-4 sm:top-[4%] logo:top-[24px] [@media(max-height:500px)]:top-3"
      >
        {/* .fx: khung logo (relative) chứa logo màu + lớp .tx chạy sáng phủ lên trên */}
        <span className="fx relative block drop-shadow-[0_2px_8px_rgb(0_0_0/0.35)]">
          <picture>
            <source media="(min-width: 1543px)" srcSet="/img/logo1-light.svg" />
            <img src="/img/logo2-light.svg" alt="" className="block h-auto w-[min(11rem,39dvh)] sm:w-[min(15rem,39dvh)] lg:w-[min(19rem,39dvh)] logo:w-[40vw]" />
          </picture>
          {/* .tx: vệt sáng chạy ngang, bị cắt theo đúng hình logo (mask = file logo gốc) */}
          <i
            aria-hidden="true"
            className="tx pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_35%,rgb(255_255_255/0.9)_50%,transparent_65%)] bg-size-[250%_100%] bg-no-repeat [mask-image:url(/img/logo2.svg)] [mask-repeat:no-repeat] [mask-size:100%_100%] motion-safe:animate-[logo-shine_8s_linear_1s_infinite] logo:[mask-image:url(/img/logo1.svg)]"
          />
        </span>
      </h1>

      {/* .sin: nút bắt đầu + chọn ngôn ngữ */}
      <div className="sin absolute inset-x-0 bottom-[10%] flex animate-[landing-in_0.9s_0.2s_ease-out_both] flex-col items-center gap-5 px-4 sm:bottom-[12%] [@media(max-height:500px)]:bottom-3 [@media(max-height:500px)]:gap-1">
        <button
          id="bStart"
          type="button"
          onClick={handleStart}
          className="group flex h-14 w-full max-w-60 items-center [@media(max-height:500px)]:h-12 justify-center gap-3 bg-white text-base font-semibold text-[#0b2a2f] shadow-lg transition-colors hover:bg-[#e9c3a8] sm:text-lg"
        >
          <span data-i="start">{current.start}</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>

        <div role="group" aria-label="Ngôn ngữ" className="slang flex items-center gap-1 sm:gap-3">
          {LANGUAGES.map((l) => {
            const active = l.code === lang;
            return (
              <button
                key={l.code}
                type="button"
                data-l={l.code}
                lang={l.code}
                aria-pressed={active}
                onClick={() => setLang(l.code)}
                className={`min-h-11 border-b-2 px-3 text-sm drop-shadow transition-colors md:text-base ${
                  active ? "on border-[#e9c3a8] font-bold text-white" : "border-transparent text-white/75 hover:text-white"
                }`}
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
