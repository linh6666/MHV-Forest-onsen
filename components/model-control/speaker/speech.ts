import type { Lang } from "../types";

/* Những phần tử đọc được khi bấm vào, tính từ chỗ bấm ra ngoài */
const READABLE = "[data-read],button,a,[role=button],[role=img],label,h1,h2,h3,h4,h5,p,li,dl > div,small";

/* Chữ hiển thị bên trong, bỏ qua biểu tượng và phần ẩn; mỗi mẩu chữ cách nhau một nhịp nghỉ */
function visibleText(el: Element): string {
  const parts: string[] = [];
  const walk = (node: Node) => {
    if (node instanceof Element && (node.getAttribute("aria-hidden") === "true" || node.tagName === "svg")) return;
    if (node instanceof Text) {
      /* React tách "Zone {id}" thành hai mẩu chữ liền nhau: ghép lại thành một */
      if (node.previousSibling instanceof Text && parts.length) parts[parts.length - 1] += node.data;
      else parts.push(node.data);
    }
    node.childNodes.forEach(walk);
  };
  walk(el);
  return parts
    .map((x) => x.trim())
    .filter(Boolean)
    .join(", ");
}

/* Nội dung cần đọc của chỗ vừa bấm; rỗng nếu bấm vào chỗ trống. Không bao giờ đọc chữ người dùng gõ vào ô nhập */
export function readableText(target: Element): string {
  if (target.closest("[data-quiet]")) return ""; /* chỗ không cần đọc, ví dụ hàng ảnh nhỏ */

  const field = target.closest("input,textarea");
  if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)
    return field.labels?.[0]?.textContent ?? "";

  const el = target.closest(READABLE);
  if (!el) return "";
  return el.getAttribute("aria-label") ?? (visibleText(el) || el.querySelector("img")?.alt || "");
}

const TO: Record<Lang, string> = { vi: " đến ", en: " to ", ko: "에서 " };
const M2: Record<Lang, string> = { vi: " mét vuông", en: " square metres", ko: " 제곱미터" };

const FLOORS: Record<Lang, string> = { vi: " tầng", en: " floors", ko: "층" };

/* Sửa các ký hiệu để giọng đọc phát âm đúng */
function normalize(text: string, lang: Lang): string {
  const out = text
    .replace(/^0\d,\s*/, "") /* số thứ tự 01, 02… trong danh mục */
    .replace(/FO;RES/gi, "Fores")
    .replace(/,?\s*m²/g, M2[lang])
    .replace(/(\d)F\b/g, `$1${FLOORS[lang]}`) /* 25F */
    .replace(/(\d)\s*[–-]\s*(?=\d)/g, `$1${TO[lang]}`)
    .replace(/\s*[·—–]\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
  if (lang === "vi") return out.replace(/Thang Long/g, "Thăng Long");
  return out.replace(/(\d)\.(?=\d{3}\b)/g, "$1,"); /* 1.402 → 1,402 */
}

/* Từ tiếng Anh có trong nội dung web. Thêm tên riêng tiếng Anh mới thì bổ sung vào đây để được đọc bằng giọng Anh */
const ENGLISH =
  "fores|starlake|landmark|tower|zone|shophouse|townhouse|clubhouse|villa|village|detached|semi|high|rise|apartment|island|" +
  "royal|banquet|avenue|promenade|secret|garden|king|queen|road|bridge|crown|metropolitan|green|haven|" +
  "eco|centerpoint|aqua|retreat|masterplan|architectural|model|operation|maintenance|manual|the|and|of|on|off|english";
const WORD = `(?:${ENGLISH})(?:['’]s)?`;
/* Cả cụm từ tiếng Anh liền nhau, kèm số đứng sau: "Landmark Tower 1" */
const PHRASE = new RegExp(`(?<![\\p{Script=Latin}\\d])${WORD}(?:[\\s-]+${WORD})*(?:\\s+\\d+)?(?![\\p{Script=Latin}\\d])`, "giu");

type Part = { text: string; lang: Lang };

/* Tách câu tiếng Việt/Hàn thành từng đoạn để cụm tiếng Anh được đọc bằng giọng Anh */
function splitByLang(text: string, lang: Lang): Part[] {
  if (lang === "en") return [{ text, lang }];
  const parts: Part[] = [];
  const add = (piece: string, pieceLang: Lang) => {
    if (/[\p{L}\d]/u.test(piece)) parts.push({ text: piece.replace(/^[\s,.;:)]+/, "").trim(), lang: pieceLang });
  };
  let from = 0;
  for (const m of text.matchAll(PHRASE)) {
    add(text.slice(from, m.index), lang);
    add(m[0], "en");
    from = m.index + m[0].length;
  }
  add(text.slice(from), lang);
  return parts;
}

/* Giọng trên mạng của Chrome tự ngắt sau khoảng 15 giây: câu dài thì chia nhỏ theo dấu câu */
function splitLong({ text, lang }: Part): Part[] {
  if (text.length <= 140) return [{ text, lang }];
  const out: Part[] = [];
  for (const piece of text.match(/[^,.;:]+[,.;:]*\s*/g) ?? [text]) {
    const last = out.at(-1);
    if (last && last.text.length + piece.length <= 140) last.text += piece;
    else out.push({ text: piece, lang });
  }
  return out;
}

let onlineFailed = false; /* giọng trên mạng từng bị lỗi thì dùng hẳn giọng có sẵn trong máy */

/* Ưu tiên giọng trên mạng vì tự nhiên và chuẩn hơn; mất mạng thì dùng giọng có sẵn trong máy */
export function findVoice(lang: Lang): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang));
  const us = voices.filter((v) => /^en[-_]us/i.test(v.lang));
  const list = us.length ? us : voices;
  const online = navigator.onLine && !onlineFailed && list.find((v) => !v.localService && /natural|google/i.test(v.name));
  /* Zira nghe rõ và mềm hơn David, giọng mặc định của Windows */
  return online || list.find((v) => v.localService && /zira/i.test(v.name)) || list.find((v) => v.localService) || list[0];
}

/* Chạy khi trình duyệt đã nạp xong danh sách giọng; trả về hàm huỷ */
export function whenVoicesReady(run: () => void): () => void {
  const synth = window.speechSynthesis;
  if (!synth || synth.getVoices().length) {
    run();
    return () => {};
  }
  synth.addEventListener("voiceschanged", run, { once: true });
  return () => synth.removeEventListener("voiceschanged", run);
}

let timer: ReturnType<typeof setTimeout> | undefined;
let current: SpeechSynthesisUtterance[] = []; /* giữ lại để trình duyệt không dọn mất khi đang đọc */

export function stopSpeaking() {
  clearTimeout(timer);
  current = [];
  window.speechSynthesis?.cancel();
}

function play(parts: Part[], fallback: SpeechSynthesisVoice) {
  stopSpeaking();
  const queue = parts.map((part, i) => {
    const voice = findVoice(part.lang) ?? fallback;
    const u = new SpeechSynthesisUtterance(part.text);
    u.voice = voice;
    u.lang = voice.lang;
    u.onerror = (e) => {
      /* interrupted/canceled: người dùng bấm chỗ khác, không phải lỗi */
      if (current !== queue || voice.localService || e.error === "interrupted" || e.error === "canceled") return;
      onlineFailed = true;
      play(parts.slice(i), fallback);
    };
    return u;
  });
  current = queue;
  /* Chrome có thể bỏ qua câu mới nếu đọc ngay sau khi vừa dừng câu cũ */
  timer = setTimeout(() => queue.forEach((u) => window.speechSynthesis.speak(u)), 60);
}

/* Dừng câu đang đọc và đọc câu mới. Trả về false nếu máy không có giọng của ngôn ngữ này */
export function speak(text: string, lang: Lang): boolean {
  if (!("speechSynthesis" in window)) return false;
  const voice = findVoice(lang);
  if (!voice) return false;
  play(splitByLang(normalize(text, lang), lang).flatMap(splitLong), voice);
  return true;
}
