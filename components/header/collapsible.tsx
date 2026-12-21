"use client";

import { useState, type ReactNode } from "react";

/* Khung header thu gọn / mở rộng bằng nút mũi tên treo bên dưới. */
export default function CollapsibleHeader({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(true);

  return (
    <header className="sticky top-0 z-20">
      {/* grid-rows 1fr <-> 0fr: trượt mượt theo đúng chiều cao nội dung */}
      <div
        id="site-header"
        inert={!open}
        className={`grid bg-[#26405a] shadow-md transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="site-header"
        aria-label={open ? "Ẩn thanh tiêu đề" : "Hiện thanh tiêu đề"}
        title={open ? "Ẩn thanh tiêu đề" : "Hiện thanh tiêu đề"}
        className="absolute left-1/2 top-full flex h-6 w-12 -translate-x-1/2 items-center justify-center rounded-b-lg bg-[#26405a] text-white shadow-md transition-colors hover:text-[#d4a64a] pointer-coarse:h-8 pointer-coarse:w-14"
      >
        <svg
          viewBox="0 0 24 24"
          className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </header>
  );
}
