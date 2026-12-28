import type { Lang } from "./types";

/* Ngôn ngữ khách chọn ở màn hình chào, chuyển sang trang điều khiển khi bấm "Bắt đầu".
   Chỉ có giá trị một lần: mở thẳng hoặc tải lại trang điều khiển thì không có */
let started: Lang | null = null;

export function markStart(lang: Lang) {
  started = lang;
}

export function takeStart(): Lang | null {
  const lang = started;
  started = null;
  return lang;
}
