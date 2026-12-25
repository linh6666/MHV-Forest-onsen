import CollapsibleHeader from "./collapsible";

/* ---------- Logo thu nhỏ ---------- */
function LogoMark() {
  return (
    <svg viewBox="0 0 64 64" className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" aria-hidden="true">
      <path d="M32 3 61 32 32 61 3 32Z" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M13 32 24 21 32 29 40 21 51 32 32 51Z" fill="currentColor" />
      <path d="M24 21 32 13 40 21 32 29Z" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

/* ---------- Header ---------- */
export default function Header() {
  return (
    <CollapsibleHeader>
      {/* Lề ngang giống phần nội dung trang (sm:p-4, lg:p-6) để header thẳng hàng với khối bản đồ */}
      <div className="mx-auto flex h-14 w-full max-w-[calc(80rem_+_1.5rem)] items-center justify-between gap-4 px-3 sm:h-16 sm:max-w-[calc(80rem_+_2rem)] sm:px-4 lg:max-w-[calc(80rem_+_3rem)] lg:px-6">
        <div className="flex min-w-0 items-center gap-3 text-white">
          <LogoMark />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-base font-extrabold tracking-wide sm:text-lg">MÔ HÌNH VIỆT</p>
            <p className="hidden text-xs text-white/70 sm:block">Tiên phong Sáng tạo</p>
          </div>
          <span className="mx-1 hidden h-8 w-px bg-white/30 md:block" aria-hidden="true" />
          <p className="hidden truncate text-sm font-semibold uppercase tracking-wide text-[#d4a64a] md:block">
            MHV Forest Onsen
          </p>
        </div>
      </div>
    </CollapsibleHeader>
  );
}
