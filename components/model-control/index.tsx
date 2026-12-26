"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import Modal from "./modal";
import "./model-control.css";

type Lang = "vi" | "en" | "ko";
type Dir = "u" | "d" | "r" | "l";

/* Kích thước gốc của ảnh phối cảnh — toạ độ điểm ghim tính theo ảnh này */
const IMG_W = 2304;
const IMG_H = 1382;

/* [mã, x, y, hướng nhãn]  — u: trên, d: dưới, r: phải, l: trái */
const PINS: [string, number, number, Dir][] = [
  ["lt1", 565, 470, "u"],
  ["th", 535, 665, "d"],
  ["sh", 800, 622, "d"],
  ["dv", 1130, 520, "u"],
  ["res", 1055, 655, "u"],
  ["banquet", 1410, 655, "u"],
  ["mall", 1240, 722, "d"],
  ["hotel", 1398, 778, "d"],
  ["lt2", 1518, 770, "r"],
  ["sdv", 1125, 894, "r"],
];

const PIN_NAMES: Record<Lang, Record<string, string>> = {
  vi: {
    lt1: "Landmark Tower 1",
    th: "Nhà phố",
    sh: "Shophouse",
    dv: "Biệt thự đơn lập",
    res: "Căn hộ cao tầng",
    banquet: "Royal Banquet",
    mall: "Trung tâm thương mại",
    hotel: "Khách sạn",
    lt2: "Landmark Tower 2",
    sdv: "Biệt thự song lập",
  },
  en: {
    lt1: "Landmark Tower 1",
    th: "Townhouse",
    sh: "Shophouse",
    dv: "Detached Villa",
    res: "High-rise Apartment",
    banquet: "Royal Banquet",
    mall: "Shopping Mall",
    hotel: "Hotel",
    lt2: "Landmark Tower 2",
    sdv: "Semi-detached Villa",
  },
  ko: {
    lt1: "랜드마크 타워 1",
    th: "타운하우스",
    sh: "샵하우스",
    dv: "단독 빌라",
    res: "고층 아파트",
    banquet: "로열 연회장",
    mall: "쇼핑몰",
    hotel: "호텔",
    lt2: "랜드마크 타워 2",
    sdv: "듀플렉스 빌라",
  },
};

const T = {
  vi: {
    nav: [
      "Giới thiệu dự án",
      "Phân khu",
      "Loại hình sản phẩm",
      "Tiện ích",
      "Hiệu ứng ánh sáng",
      "Thư viện",
      "Hướng dẫn sử dụng",
      "Chế độ chiếu sáng",
    ],
    full: "Toàn màn hình",
    unfull: "Thu nhỏ",
    acc: "Quản trị",
    exit: "Thoát",
    hint: "Chạm vào công trình trên ảnh để xem chi tiết và bật đèn trên sa bàn.",
    film: "Xem phim dự án",
    lamp: "Đèn mô hình",
    back: "Quay lại",
    k: "Hưng Yên · Việt Nam",
    p: "Cả đô thị như một “Cung điện hiện đại” — mái hiên, tường bao, sân trong và vườn của kiến trúc cung đình được chuyển hoá thành trật tự đô thị mới, mang hồn vương triều Trần giữa lòng Hưng Yên.",
    stats: ["Phân khu", "Làng chủ đề", "Hecta", "Căn thấp tầng", "Landmark Tower"],
    todo: "Nội dung đang được cập nhật.",
  },
  en: {
    nav: [
      "Project overview",
      "Zones",
      "Product types",
      "Amenities",
      "Light effects",
      "Gallery",
      "User guide",
      "Lighting modes",
    ],
    full: "Full screen",
    unfull: "Exit full screen",
    acc: "Admin",
    exit: "Exit",
    hint: "Tap a building on the image to see its details and light it on the model.",
    film: "Watch the film",
    lamp: "Model lights",
    back: "Back",
    k: "Hung Yen · Vietnam",
    p: "A whole city composed like a “modern Cung điện” — palace eaves, walls, courtyards and gardens translated into a new urban order, carrying the spirit of the Trần dynasty into Hung Yen.",
    stats: ["Zones", "Themed villages", "Hectares", "Low-rise units", "Landmark Tower"],
    todo: "Content coming soon.",
  },
  ko: {
    nav: ["프로젝트 소개", "구역", "상품 유형", "편의시설", "조명 연출", "갤러리", "사용 안내", "조명 모드"],
    full: "전체 화면",
    unfull: "화면 축소",
    acc: "관리자",
    exit: "나가기",
    hint: "이미지의 건물을 누르면 상세 정보가 열리고 모형 조명이 켜집니다.",
    film: "프로젝트 영상 보기",
    lamp: "모형 조명",
    back: "뒤로",
    k: "흥옌 · 베트남",
    p: "도시 전체를 ‘현대의 궁전’처럼 구성했습니다 — 궁궐 건축의 처마, 담장, 안뜰과 정원을 새로운 도시 질서로 옮겨 흥옌의 중심에 쩐 왕조의 정신을 담았습니다.",
    stats: ["구역", "테마 빌리지", "헥타르", "저층 세대", "랜드마크 타워"],
    todo: "콘텐츠 준비 중입니다.",
  },
} satisfies Record<Lang, unknown>;

const STATS = ["04", "04", "96", "1.402", "25F"];

const LANGS: { id: Lang; label: string }[] = [
  { id: "vi", label: "VI" },
  { id: "en", label: "EN" },
  { id: "ko", label: "KR" },
];

/* ---------- Cờ (vẽ đơn giản) ---------- */
function Flag({ lang }: { lang: Lang }) {
  if (lang === "vi")
    return (
      <svg className="flag" viewBox="0 0 30 20" aria-hidden>
        <rect width="30" height="20" fill="#da251d" />
        <polygon
          fill="#ff0"
          points="15,4 16.18,7.64 20,7.64 16.91,9.88 18.09,13.52 15,11.27 11.91,13.52 13.09,9.88 10,7.64 13.82,7.64"
        />
      </svg>
    );
  if (lang === "en")
    return (
      <svg className="flag" viewBox="0 0 60 40" aria-hidden>
        <rect width="60" height="40" fill="#012169" />
        <path d="M0,0 60,40M60,0 0,40" stroke="#fff" strokeWidth="8" />
        <path d="M0,0 60,40M60,0 0,40" stroke="#c8102e" strokeWidth="3" />
        <path d="M30,0V40M0,20H60" stroke="#fff" strokeWidth="12" />
        <path d="M30,0V40M0,20H60" stroke="#c8102e" strokeWidth="7" />
      </svg>
    );
  return (
    <svg className="flag" viewBox="0 0 30 20" aria-hidden>
      <rect width="30" height="20" fill="#fff" />
      <circle cx="15" cy="10" r="5" fill="#cd2e3a" />
      <path d="M10,10a5,5 0 0 0 10,0a2.5,2.5 0 0 0-5,0a2.5,2.5 0 0 1-5,0" fill="#0047a0" />
      <g stroke="#000" strokeWidth="1.1">
        <path d="M5,4.5 7.5,2.5M5.8,5.4 8.3,3.4M22.5,2.5 25,4.5M21.7,3.4 24.2,5.4M5,15.5 7.5,17.5M22.5,17.5 25,15.5M21.7,16.6 24.2,14.6M5.8,14.6 8.3,16.6" />
      </g>
    </svg>
  );
}

/* Logo có dải màu chạy (dùng mask SVG) */
function Fx({ kind, label }: { kind: "word" | "stack"; label: string }) {
  return (
    <span className={`mc-fx ${kind}`} role="img" aria-label={label}>
      <i />
    </span>
  );
}

export default function ModelControl() {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>("vi");
  const [page, setPage] = useState(0);
  const [pin, setPin] = useState<string | null>(null);
  const [lights, setLights] = useState<"on" | "off">("on");
  const [isFull, setIsFull] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const t = T[lang];

  /* Khoá cuộn trang khi ở giao diện toàn màn hình */
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onFs = () => setIsFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      html.style.overflow = prev;
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, []);

  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.().catch(() => {});
  };

  const exit = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    router.push("/");
  };

  const back = () => {
    if (pin) setPin(null);
    else if (page !== 0) setPage(0);
    else exit();
  };

  return (
    <div className="mc" lang={lang === "ko" ? "ko" : lang}>
      {/* ===== Vùng ảnh ===== */}
      <main className="mc-main">
        <div className="mc-abox">
          <Image
            src="/img/Introduce.jpg"
            alt="FO;RES Starlake"
            width={IMG_W}
            height={IMG_H}
            preload
            sizes="100vw"
          />
        </div>

        <div className="mc-shade" />

        {page === 0 ? (
          <>
            <div className="mc-abox pins">
              {PINS.map(([id, x, y, dir]) => (
                <button
                  key={id}
                  type="button"
                  className={`mc-pin ${dir}${pin === id ? " on" : ""}`}
                  style={{ left: `${(x / IMG_W) * 100}%`, top: `${(y / IMG_H) * 100}%` } as CSSProperties}
                  aria-pressed={pin === id}
                  onClick={() => setPin((p) => (p === id ? null : id))}
                >
                  <span>{PIN_NAMES[lang][id]}</span>
                </button>
              ))}
            </div>

            <section className="mc-cap" key={lang}>
              <div className="mc-k">{t.k}</div>
              <h1 className="mc-ttl">
                <Fx kind="word" label="FO;RES Starlake" />
              </h1>
              <p>{t.p}</p>
              <div className="mc-stats">
                {STATS.map((v, i) => (
                  <div className="mc-stat" key={i}>
                    <b>{v}</b>
                    <span>{t.stats[i]}</span>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          <section className="mc-todo">
            <h2>{t.nav[page]}</h2>
            <p>{t.todo}</p>
          </section>
        )}

        {/* Thanh công cụ */}
        <div className="mc-bar">
          <div className="mc-seg" role="group" aria-label="Language">
            {LANGS.map((l) => (
              <button
                key={l.id}
                type="button"
                className={lang === l.id ? "on" : undefined}
                aria-pressed={lang === l.id}
                onClick={() => setLang(l.id)}
              >
                <Flag lang={l.id} />
                {l.label}
              </button>
            ))}
          </div>

          <button type="button" className="mc-tool" onClick={toggleFull} aria-pressed={isFull}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              {isFull ? (
                <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
              ) : (
                <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
              )}
            </svg>
            <span>{isFull ? t.unfull : t.full}</span>
          </button>

          <button type="button" className="mc-tool" onClick={() => setAdminOpen(true)} aria-haspopup="dialog">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
            </svg>
            <span>{t.acc}</span>
          </button>

          <button type="button" className="mc-tool" onClick={exit}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10" />
            </svg>
            <span>{t.exit}</span>
          </button>
        </div>
      </main>

      {/* ===== Cột menu ===== */}
      <aside className="mc-side">
        <div className="mc-logo">
          <Fx kind="stack" label="FO;RES Starlake" />
        </div>

        <nav className="mc-nav">
          {t.nav.map((label, i) => (
            <button
              key={i}
              type="button"
              className={`mc-navi${page === i ? " cur" : ""}`}
              aria-current={page === i ? "page" : undefined}
              onClick={() => {
                setPage(i);
                setPin(null);
              }}
            >
              <i>{String(i + 1).padStart(2, "0")}</i>
              <b>{label}</b>
            </button>
          ))}
        </nav>

        <div className="mc-sub">
          <h5>FO;RES Starlake</h5>
          <p className="mc-hint">{pin ? PIN_NAMES[lang][pin] : t.hint}</p>
        </div>

        <button type="button" className="mc-film">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M6 3.5v17L21 12z" />
          </svg>
          {t.film}
        </button>

        <div className="mc-ctrl">
          <span className="lab">{t.lamp}</span>
          <button
            type="button"
            className={`mc-cb${lights === "on" ? " on-sel" : ""}`}
            aria-pressed={lights === "on"}
            onClick={() => setLights("on")}
          >
            ON
          </button>
          <button
            type="button"
            className={`mc-cb${lights === "off" ? " off-sel" : ""}`}
            aria-pressed={lights === "off"}
            onClick={() => setLights("off")}
          >
            OFF
          </button>
          <button type="button" className="mc-cb" onClick={back} aria-label={t.back} title={t.back}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
        </div>
      </aside>

      <Modal open={adminOpen} onClose={() => setAdminOpen(false)} lang={lang} />
    </div>
  );
}
