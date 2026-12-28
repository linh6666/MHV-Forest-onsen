import { GROUPS, itemName, type AmenitySelection } from "./amenities/data";
import { PIN_NAMES } from "./introduce/pins";
import { EFFECTS, type EffectId } from "./light-effects/data";
import { MODES, type ModeId } from "./lighting-modes/data";
import type { ProductSelection } from "./products/data";
import type { Lang } from "./types";
import { TYPE_NAMES, type PickedType, type ZoneSelection } from "./zones/data";

/* pages: nội dung khi mới vào từng trang, chưa chọn mục nào (đúng thứ tự danh mục 01–08) */
const T: Record<Lang, Record<"sent" | "film" | "off" | "isOff", string> & { pages: string[]; many: (n: number) => string }> = {
  vi: {
    sent: "Đã gửi lệnh tới sa bàn",
    pages: [
      "Hiệu ứng đèn mặc định",
      "Toàn bộ phân khu",
      "Toàn bộ loại hình sản phẩm",
      "Toàn bộ tiện ích",
      "Hiệu ứng ánh sáng – Đèn mặc định",
      "Thư viện – Đèn mặc định",
      "Hướng dẫn sử dụng – Đèn mặc định",
      "Chế độ chiếu sáng – Đèn mặc định",
    ],
    film: "Hiệu ứng ngẫu nhiên theo phim",
    off: "Tắt toàn bộ đèn",
    isOff: "Đèn mô hình đang tắt · Bấm ON để bật lại",
    many: (n) => `${n} mục đang chọn`,
  },
  en: {
    sent: "Command sent to the model",
    pages: [
      "Default light effect",
      "All zones",
      "All product types",
      "All amenities",
      "Light effects – Default lights",
      "Gallery – Default lights",
      "User guide – Default lights",
      "Lighting modes – Default lights",
    ],
    film: "Random effect following the film",
    off: "All lights off",
    isOff: "Model lights are off · Press ON to turn them on",
    many: (n) => `${n} items selected`,
  },
  ko: {
    sent: "모형에 명령을 보냈습니다",
    pages: [
      "기본 조명 효과",
      "전체 구역",
      "전체 상품 유형",
      "전체 편의시설",
      "조명 연출 – 기본 조명",
      "갤러리 – 기본 조명",
      "사용 안내 – 기본 조명",
      "조명 모드 – 기본 조명",
    ],
    film: "영상에 맞춘 무작위 효과",
    off: "모든 조명 끄기",
    isOff: "모형 조명이 꺼져 있습니다 · ON을 눌러 켜세요",
    many: (n) => `${n}개 항목 선택됨`,
  },
};

/* Các lựa chọn quyết định đèn nào sáng trên sa bàn */
export type LightState = {
  page: number; /* số trang, theo thứ tự danh mục */
  pin: string | null;
  zones: ZoneSelection;
  products: ProductSelection;
  amenities: AmenitySelection;
  effect: EffectId | null;
  mode: ModeId | null;
  film: boolean;
};

/* Tên những mục đang chọn; rỗng nghĩa là chưa chọn gì */
function litNames(lang: Lang, s: LightState): string[] {
  const names = TYPE_NAMES[lang];
  const pickName = (x: PickedType) => `${names[x.id]} – Zone ${x.zone}`;
  /* Chế độ Đơn tích cả mục cha lẫn mục con: chỉ nêu mục con đang xem */
  const zoneIds = !s.zones.multi && s.zones.types.length ? [] : s.zones.ids;
  const productIds = !s.products.multi && s.products.picks.length ? [] : s.products.ids;
  const effect = EFFECTS.find((e) => e.id === s.effect);
  const mode = MODES.find((m) => m.id === s.mode);

  return [
    ...(s.pin ? [PIN_NAMES[lang][s.pin]] : []),
    ...zoneIds.map((id) => `Zone ${id}`),
    ...s.zones.types.map(pickName),
    ...productIds.map((id) => names[id]),
    ...s.products.picks.map(pickName),
    ...GROUPS.filter((g) => s.amenities.ids.includes(g.id)).map((g) => g.name[lang]),
    ...s.amenities.items.map((id) => itemName(lang, id)),
    ...(effect ? [effect.name[lang]] : []),
    ...(mode ? [`${mode.name[lang]} (${mode.desc[lang]})`] : []),
  ];
}

/* Khoá so sánh: đổi khoá nghĩa là lệnh gửi tới sa bàn đã thay đổi */
export const lightKey = (s: LightState) => [s.film, ...litNames("vi", s)].join("|");

/* Dòng thông báo cho lệnh đang có hiệu lực */
export function lightMessage(lang: Lang, s: LightState): string {
  const t = T[lang];
  const names = litNames(lang, s);
  const what = s.film ? t.film : names.length > 2 ? t.many(names.length) : names.join(", ") || t.pages[s.page];
  return `${t.sent} · ${what}`;
}

export const offMessage = (lang: Lang) => `${T[lang].sent} · ${T[lang].off}`;
export const stillOffMessage = (lang: Lang) => T[lang].isOff;
