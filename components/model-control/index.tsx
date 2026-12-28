"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ComponentType } from "react";
import NotificationExtension from "@/common/extension/NotificationExtension";
import Amenities from "./amenities";
import { NO_AMENITY, stepBack as stepBackAmenity } from "./amenities/data";
import AmenitiesHead from "./amenities/head";
import AmenitiesSide from "./amenities/side";
import { lightKey, lightMessage, offMessage, stillOffMessage, type LightState } from "./command";
import Film from "./film";
import Fx from "./fx";
import Gallery from "./gallery";
import type { GalleryView } from "./gallery/data";
import GallerySide from "./gallery/side";
import Guide from "./guide";
import GuideSide from "./guide/side";
import Introduce from "./introduce";
import { IMG_H, IMG_W, PIN_NAMES } from "./introduce/pins";
import LightEffects from "./light-effects";
import type { EffectId } from "./light-effects/data";
import LightEffectsSide from "./light-effects/side";
import LightingModes from "./lighting-modes";
import type { ModeId } from "./lighting-modes/data";
import LightingModesSide from "./lighting-modes/side";
import Modal from "./modal";
import PageHead from "./page-head";
import Products from "./products";
import { NO_PRODUCT, stepBack as stepBackProduct } from "./products/data";
import ProductsHead from "./products/head";
import ProductsSide from "./products/side";
import Speaker from "./speaker";
import type { Lang, PageProps } from "./types";
import Zones from "./zones";
import { NO_ZONE, stepBack } from "./zones/data";
import ZonesHead from "./zones/head";
import ZonesSide from "./zones/side";
import "./model-control.css";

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
  },
} satisfies Record<Lang, unknown>;

/* Trang "Xem phim dự án" — mở bằng nút riêng, nằm ngoài danh sách nav (0–7) */
const FILM_PAGE = 8;
const ZONES_PAGE = 1;
const PRODUCTS_PAGE = 2;
const AMENITIES_PAGE = 3;
const EFFECTS_PAGE = 4;
const GALLERY_PAGE = 5;
const GUIDE_PAGE = 6;
const MODES_PAGE = 7;

/* Nội dung từng trang theo số trang; các trang 0–5 và 7 (Introduce, Zones, Products, Amenities, LightEffects, Gallery, LightingModes) hiển thị riêng vì dùng chung lựa chọn với khung ngoài */
const PAGES: Record<number, ComponentType<PageProps>> = {
  [GUIDE_PAGE]: Guide,
  [FILM_PAGE]: Film,
};

const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: "vi", label: "VI", name: "Tiếng Việt" },
  { id: "en", label: "EN", name: "English" },
  { id: "ko", label: "KR", name: "한국어" },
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

export default function ModelControl() {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>("vi");
  const [page, setPage] = useState(0);
  const [pin, setPin] = useState<string | null>(null);
  const [zones, setZones] = useState(NO_ZONE);
  const [products, setProducts] = useState(NO_PRODUCT);
  const [amenities, setAmenities] = useState(NO_AMENITY);
  const [effect, setEffect] = useState<EffectId | null>(null);
  const [mode, setMode] = useState<ModeId | null>(null);
  const [gallery, setGallery] = useState<GalleryView>("photos");
  const [lights, setLights] = useState<"on" | "off">("on");
  const [isFull, setIsFull] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const t = T[lang];
  const Page = PAGES[page];
  const isFilm = page === FILM_PAGE || gallery === "video";
  /* Các trang có phần đầu trang riêng trong thanh công cụ */
  const hasHead = page >= ZONES_PAGE && page <= MODES_PAGE;
  const isDark = page === EFFECTS_PAGE || page === MODES_PAGE;

  /* Thông báo lệnh gửi tới sa bàn: hiện khi bấm chuyển trang, bấm ON/OFF (clicks) hoặc khi mục được chọn thay đổi (key) */
  const light: LightState = { page, pin, zones, products, amenities, effect, mode, film: isFilm };
  const key = lightKey(light);
  const [clicks, setClicks] = useState(0);
  const [notice, setNotice] = useState({ id: 0, key, clicks, lights, open: false, switched: false });
  if (notice.key !== key || notice.clicks !== clicks)
    setNotice({ id: notice.id + 1, key, clicks, lights, open: true, switched: notice.lights !== lights });
  const closeNotice = useCallback(() => setNotice((n) => ({ ...n, open: false })), []);
  const message =
    lights === "on" ? lightMessage(lang, light) : notice.switched ? offMessage(lang) : stillOffMessage(lang);

  const switchLights = (next: "on" | "off") => {
    setLights(next);
    setClicks(clicks + 1);
  };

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

  /* Chuyển trang và bỏ các lựa chọn đang có */
  const go = useCallback((next: number) => {
    setPage(next);
    setClicks((n) => n + 1);
    setPin(null);
    setZones(NO_ZONE);
    setProducts(NO_PRODUCT);
    setAmenities(NO_AMENITY);
    setEffect(null);
    setMode(null);
    setGallery("photos");
  }, [setClicks]);

  /* Vào từ nút Bắt đầu ở màn hình chào: mở trang Giới thiệu bằng ngôn ngữ đã chọn */
  const start = useCallback(
    (next: Lang) => {
      setLang(next);
      go(0);
      return T[next].nav[0];
    },
    [go],
  );

  const back = () => {
    const prev = stepBack(zones);
    const prevProduct = stepBackProduct(products);
    const prevAmenity = stepBackAmenity(amenities);
    if (pin) setPin(null);
    else if (prev) setZones(prev);
    else if (prevProduct) setProducts(prevProduct);
    else if (prevAmenity) setAmenities(prevAmenity);
    else if (effect) setEffect(null);
    else if (mode) setMode(null);
    else if (gallery === "video") setGallery("photos");
    else if (page !== 0) go(0);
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
          <Introduce lang={lang} pin={pin} onPin={setPin} />
        ) : page === ZONES_PAGE ? (
          <Zones lang={lang} sel={zones} onSel={setZones} />
        ) : page === PRODUCTS_PAGE ? (
          <Products lang={lang} sel={products} onSel={setProducts} />
        ) : page === AMENITIES_PAGE ? (
          <Amenities lang={lang} sel={amenities} onSel={setAmenities} />
        ) : page === EFFECTS_PAGE ? (
          <LightEffects lang={lang} effect={effect} onEffect={setEffect} lightsOn={lights === "on"} />
        ) : page === GALLERY_PAGE ? (
          <Gallery lang={lang} view={gallery} onView={setGallery} />
        ) : page === MODES_PAGE ? (
          <LightingModes lang={lang} mode={mode} onMode={setMode} lightsOn={lights === "on"} />
        ) : (
          <Page lang={lang} onClose={() => go(0)} />
        )}

        {/* Thanh công cụ (ẩn khi xem phim để không che video) */}
        {!isFilm && (
          <div className={`mc-bar${hasHead ? " is-zones" : ""}${hasHead && page >= EFFECTS_PAGE ? " is-wide" : ""}${isDark ? " is-dark" : ""}${zones.view?.id || products.view || amenities.view?.item ? " is-type" : ""}`}>
            {page === ZONES_PAGE && (
              <ZonesHead lang={lang} sel={zones} onSel={setZones} onBack={back} />
            )}
            {page === PRODUCTS_PAGE && (
              <ProductsHead lang={lang} sel={products} onSel={setProducts} onBack={back} />
            )}
            {page === AMENITIES_PAGE && (
              <AmenitiesHead lang={lang} sel={amenities} onSel={setAmenities} onBack={back} />
            )}
            {page >= EFFECTS_PAGE && page <= MODES_PAGE && (
              <PageHead num={page + 1} title={t.nav[page]} back={t.back} onBack={back} />
            )}

            <div className="mc-seg" role="group" aria-label="Language">
              {LANGS.map((l) => (
                <button
                  key={l.id}
                  lang={l.id}
                  aria-label={l.name}
                  title={l.name}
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

            <button
              type="button"
              className="mc-tool full"
              onClick={toggleFull}
              aria-pressed={isFull}
              aria-label={isFull ? t.unfull : t.full}
            >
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
        )}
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
              onClick={() => go(i)}
            >
              <i>{String(i + 1).padStart(2, "0")}</i>
              <b>{label}</b>
            </button>
          ))}
        </nav>

        {page === ZONES_PAGE ? (
          <ZonesSide lang={lang} sel={zones} onSel={setZones} />
        ) : page === PRODUCTS_PAGE ? (
          <ProductsSide lang={lang} sel={products} onSel={setProducts} />
        ) : page === AMENITIES_PAGE ? (
          <AmenitiesSide lang={lang} sel={amenities} onSel={setAmenities} />
        ) : page === EFFECTS_PAGE ? (
          <LightEffectsSide lang={lang} effect={effect} onEffect={setEffect} />
        ) : page === GALLERY_PAGE ? (
          <GallerySide lang={lang} view={gallery} onView={setGallery} />
        ) : page === MODES_PAGE ? (
          <LightingModesSide lang={lang} mode={mode} onMode={setMode} />
        ) : page === GUIDE_PAGE ? (
          <GuideSide lang={lang} />
        ) : (
          <>
            <div className="mc-sub">
              <h5>FO;RES Starlake</h5>
              <p className="mc-hint">{pin ? PIN_NAMES[lang][pin] : t.hint}</p>
            </div>

            <button
              type="button"
              className={`mc-film${page === FILM_PAGE ? " cur" : ""}`}
              aria-current={page === FILM_PAGE ? "page" : undefined}
              onClick={() => go(FILM_PAGE)}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M6 3.5v17L21 12z" />
              </svg>
              {t.film}
            </button>
          </>
        )}

        <NotificationExtension
          id={notice.id}
          message={notice.open ? message : null}
          className={`mc-notice${page === 0 || page === FILM_PAGE ? " above-film" : ""}`}
          onClose={closeNotice}
        />

        <div className="mc-ctrl">
          <span className="lab">{t.lamp}</span>
          <button
            type="button"
            className={`mc-cb${lights === "on" ? " sel" : ""}`}
            aria-pressed={lights === "on"}
            onClick={() => switchLights("on")}
          >
            ON
          </button>
          <button
            type="button"
            className={`mc-cb${lights === "off" ? " sel" : ""}`}
            aria-pressed={lights === "off"}
            onClick={() => switchLights("off")}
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

      <Speaker lang={lang} quiet={isFilm} onStart={start} />

      <Modal open={adminOpen} onClose={() => setAdminOpen(false)} lang={lang} />
    </div>
  );
}
