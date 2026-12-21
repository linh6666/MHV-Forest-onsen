import { Suspense } from "react";
import { cookies } from "next/headers";
import { logout } from "@/app/login/actions";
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

/* ---------- Tài khoản + đăng xuất (đọc cookie nên đặt trong Suspense) ---------- */
async function UserMenu() {
  const cookieStore = await cookies();
  const username = cookieStore.get("session")?.value ?? "";

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {username && (
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d4a64a] text-sm font-bold uppercase text-[#26405a]"
          >
            {username.charAt(0)}
          </span>
          <span className="hidden text-sm font-medium text-white sm:inline">{username}</span>
        </div>
      )}

      <span className="hidden h-6 w-px bg-white/30 sm:block" aria-hidden="true" />

      <form action={logout}>
        <button
          type="submit"
          aria-label="Đăng xuất"
          className="flex h-10 items-center gap-2 rounded-full border border-white/60 px-3 text-sm font-medium text-white transition-colors hover:border-[#d4a64a] hover:bg-[#d4a64a] hover:text-[#26405a] sm:px-4"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3M14 17l5-5-5-5M19 12H8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="hidden sm:inline">Đăng xuất</span>
        </button>
      </form>
    </div>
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

        <Suspense fallback={<div className="h-10 w-10 animate-pulse rounded-full bg-white/20 sm:w-32" />}>
          <UserMenu />
        </Suspense>
      </div>
    </CollapsibleHeader>
  );
}
