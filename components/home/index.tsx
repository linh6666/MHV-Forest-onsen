"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { logout } from "@/app/login/actions";

/* ---------- Dữ liệu khu vực ---------- */
// x, y: vị trí nhãn trên bản đồ, tính theo % chiều rộng / chiều cao ảnh.
type Zone = { id: string; name: string; x: number; y: number };

const ZONES: Zone[] = [
  { id: "khu-a", name: "Biệt thự khu A", x: 52, y: 31 },
  { id: "khu-b", name: "Biệt thự khu B", x: 36, y: 56 },
  { id: "khu-c", name: "Biệt thự khu C", x: 49, y: 47 },
  { id: "khu-d", name: "Biệt thự khu D", x: 63, y: 52 },
  { id: "center-park", name: "Center Park", x: 66, y: 37 },
  { id: "center-park-2", name: "Center Park 2", x: 81, y: 44 },
  { id: "ciputra-tower", name: "Ciputra Tower", x: 72, y: 22 },
  { id: "dong-do-green", name: "Đông Đô Green", x: 20, y: 66 },
  { id: "ciputra-tower-2", name: "Ciputra Tower", x: 72, y: 22 },
  { id: "dong-do-green-2", name: "Đông Đô Green", x: 20, y: 66 },
   { id: "ciputra-tower-3", name: "Ciputra Tower", x: 72, y: 22 },
  { id: "dong-do-green-3", name: "Đông Đô Green", x: 20, y: 66 },
];

// Số nút hiển thị tối đa trong menu (desktop) trước khi xuất hiện thanh cuộn.
const VISIBLE_ROWS = 8;

/* ---------- Logo ---------- */
function Logo() {
  return (
    <div className="flex flex-col items-center gap-1 text-white max-lg:flex-row max-lg:justify-center max-lg:gap-3">
      <svg viewBox="0 0 64 64" className="h-14 w-14 max-lg:h-10 max-lg:w-10 max-lg:shrink-0" aria-hidden="true">
        <path d="M32 3 61 32 32 61 3 32Z" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M13 32 24 21 32 29 40 21 51 32 32 51Z" fill="currentColor" />
        <path d="M24 21 32 13 40 21 32 29Z" fill="currentColor" opacity="0.55" />
      </svg>
      <div className="flex flex-col items-center gap-1 max-lg:items-start max-lg:gap-0">
        <p className="text-xl font-extrabold tracking-wide max-lg:text-lg">MÔ HÌNH VIỆT</p>
        <p className="text-xs text-white/80">Tiên phong Sáng tạo</p>
      </div>
    </div>
  );
}

/* ---------- Khung viền bo góc trong sidebar ---------- */
function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-white/70 ${className}`}>{children}</div>;
}

/* ---------- Trang chủ: bản đồ dự án ---------- */
export default function Welcome() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = ZONES.find((z) => z.id === activeId);

  return (
    <section className="flex w-full max-w-7xl flex-col overflow-hidden shadow-lg lg:flex-row">
      {/* Bản đồ */}
      <div className="relative aspect-video w-full bg-[#2f4a2c] lg:flex-1">
        <Image
          src="/img/ecoretreat_1.jpg"
          alt="Mặt bằng tổng thể dự án"
          fill
          preload
          sizes="(min-width: 1024px) 80vw, 100vw"
          className="object-cover"
        />

        {active && (
          <div
            key={active.id}
            className={`pointer-events-none absolute -translate-y-1/2 ${active.x > 60 ? "max-lg:-translate-x-full" : ""}`}
            style={{ left: `${active.x}%`, top: `${active.y}%` }}
          >
            <span
              className={`absolute -left-1.5 top-1/2 h-3 w-3 -translate-y-1/2 animate-ping rounded-full bg-[#d4a64a] max-sm:h-2.5 max-sm:w-2.5 ${
                active.x > 60 ? "max-lg:left-auto max-lg:-right-1.5" : ""
              }`}
            />
            <span
              className={`ml-3 block whitespace-nowrap rounded-md border border-white/20 bg-[#26405a]/95 px-3 py-2 text-[11px] font-semibold uppercase text-[#d4a64a] shadow-md max-sm:px-2 max-sm:py-1 max-sm:text-[10px] sm:text-xs ${
                active.x > 60 ? "max-lg:ml-0 max-lg:mr-3" : ""
              }`}
            >
              {active.name}
            </span>
          </div>
        )}
      </div>

      {/* Sidebar */}
      <aside className="flex w-full flex-col gap-3 bg-[#26405a] p-2.5 max-lg:gap-2 lg:w-60">
        <Panel className="px-4 py-5 max-lg:py-3">
          <Logo />
        </Panel>

        <Panel className="py-3 text-center max-lg:py-2">
          <h2 className="font-bold uppercase text-[#d4a64a]">Dự án tiêu biểu</h2>
        </Panel>

        <Panel className="flex-1 px-6 py-5 max-sm:px-3 max-lg:py-3">
          {/* Danh sách cao tối đa bằng VISIBLE_ROWS nút; nhiều hơn thì cuộn (ẩn thanh cuộn).
              Số hàng theo số cột: mobile 2 cột, tablet 4 cột, desktop 1 cột.
              Chiều cao nút: h-11 (2.75rem) dưới lg, h-9 (2.25rem) từ lg. Khoảng cách: gap-2 mobile, gap-3 còn lại. */}
          <ul
            style={
              {
                "--rows-xs": Math.ceil(VISIBLE_ROWS / 2),
                "--rows-sm": Math.ceil(VISIBLE_ROWS / 4),
                "--rows-lg": VISIBLE_ROWS,
              } as CSSProperties
            }
            className="grid grid-cols-2 gap-3 overflow-y-auto [scrollbar-width:none] max-sm:max-h-[calc(var(--rows-xs)_*_2.75rem_+_(var(--rows-xs)_-_1)_*_0.5rem)] max-sm:gap-2 sm:grid-cols-4 sm:max-lg:max-h-[calc(var(--rows-sm)_*_2.75rem_+_(var(--rows-sm)_-_1)_*_0.75rem)] lg:max-h-[calc(var(--rows-lg)_*_2.25rem_+_(var(--rows-lg)_-_1)_*_0.75rem)] lg:grid-cols-1 [&::-webkit-scrollbar]:hidden"
          >
            {ZONES.map((zone) => {
              const isActive = zone.id === activeId;
              return (
                <li key={zone.id}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(isActive ? null : zone.id)}
                    className={`h-9 w-full rounded-full px-3 text-xs max-lg:h-11 font-semibold uppercase transition-colors active:scale-[0.98] ${
                      isActive
                        ? "bg-[#d4a64a] text-[#26405a]"
                        : "bg-zinc-200 text-zinc-700 hover:bg-white"
                    }`}
                  >
                    {zone.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel className="flex items-center justify-center gap-4 py-6 max-lg:py-2">
          <button
            type="button"
            aria-label="Quay lại"
            onClick={() => setActiveId(null)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white max-lg:h-11 max-lg:w-11 text-[#26405a] transition-transform hover:scale-110"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Đăng xuất */}
          <form action={logout}>
            <button
              type="submit"
              aria-label="Đăng xuất"
              title="Đăng xuất"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white max-lg:h-11 max-lg:w-11 text-[#26405a] transition hover:scale-110 hover:bg-[#d4a64a]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11" strokeLinecap="round" strokeLinejoin="round" transform="matrix(-1 0 0 1 24 0)" />
              </svg>
            </button>
          </form>
        </Panel>
      </aside>
    </section>
  );
}
