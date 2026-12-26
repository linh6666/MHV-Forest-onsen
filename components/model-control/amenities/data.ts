import { PIN_NAMES } from "../introduce/pins";
import type { Lang } from "../types";

export type GroupId =
  | "commerce"
  | "landscape"
  | "traffic"
  | "parking"
  | "clubhouse"
  | "culture"
  | "education"
  | "infra";

export type ItemId =
  | "hotel"
  | "lt1"
  | "lt2"
  | "mall"
  | "banquet"
  | "bridge"
  | "king"
  | "queen"
  | "promenade"
  | "garden";

export type Group = {
  id: GroupId;
  color: string; /* trùng màu trên mặt bằng ở trang tổng quan */
  lit: string; /* màu đậm khi đang sáng ở trang chi tiết */
  name: Record<Lang, string>;
  desc?: Record<Lang, string>; /* chưa có mô tả thì bỏ trống */
  items: ItemId[]; /* các hạng mục bên trong, có thể trống */
};

export const GROUPS: Group[] = [
  {
    id: "commerce",
    color: "#e9a685",
    lit: "#d5815d",
    name: { vi: "Thương mại & Dịch vụ", en: "Commerce & Services", ko: "상업 및 서비스" },
    desc: {
      vi: "Hai cụm Landmark ở hai đầu Royal Avenue cùng khách sạn và trung tâm thương mại bên công viên hồ trung tâm.",
      en: "Two Landmark clusters at either end of Royal Avenue, with a hotel and a shopping mall beside the central lake park.",
      ko: "로열 애비뉴 양 끝의 두 랜드마크 단지와 중앙 호수공원 옆의 호텔, 쇼핑몰.",
    },
    items: ["hotel", "lt1", "lt2", "mall"],
  },
  {
    id: "landscape",
    color: "#c0e1c4",
    lit: "#8cc497",
    name: { vi: "Hệ thống cảnh quan", en: "Landscape", ko: "조경 시스템" },
    items: ["banquet", "bridge", "king", "queen", "promenade", "garden"],
  },
  { id: "traffic", color: "#f2e9dc", lit: "#f3d9b0", name: { vi: "Hệ thống giao thông", en: "Road network", ko: "교통 시스템" }, items: [] },
  { id: "parking", color: "#cacbc4", lit: "#a3a598", name: { vi: "Bãi đỗ xe", en: "Parking", ko: "주차장" }, items: [] },
  { id: "clubhouse", color: "#bc8473", lit: "#b3664f", name: { vi: "Clubhouse", en: "Clubhouse", ko: "클럽하우스" }, items: [] },
  { id: "culture", color: "#cfbdda", lit: "#b08cc6", name: { vi: "Văn hoá", en: "Culture", ko: "문화" }, items: [] },
  { id: "education", color: "#efdfa3", lit: "#e3c04f", name: { vi: "Giáo dục", en: "Education", ko: "교육" }, items: [] },
  {
    id: "infra",
    color: "#aabdd1",
    lit: "#7f9ec2",
    name: { vi: "Hạ tầng kỹ thuật", en: "Technical infrastructure", ko: "기술 인프라" },
    items: [],
  },
];

/* Tên riêng, giữ nguyên ở mọi ngôn ngữ; các mục còn lại lấy từ điểm ghim trang Giới thiệu */
const PROPER: Partial<Record<ItemId, string>> = {
  bridge: "Thang Long Bridge",
  king: "King’s Road",
  queen: "Queen’s Road",
  promenade: "Royal Promenade",
  garden: "Royal Secret Garden",
};

export const itemName = (lang: Lang, id: ItemId) => PROPER[id] ?? PIN_NAMES[lang][id];

/* Ảnh và mô tả từng hạng mục; mục nào chưa có thì bỏ trống */
export const ITEM_INFO: Partial<Record<ItemId, { thumb?: string; photos?: string[]; desc?: Record<Lang, string> }>> = {
  hotel: {
    thumb: "/img/amenities/hotel.jpg",
    photos: ["/img/amenities/central-park.jpg", "/img/amenities/hotel-wide.jpg"],
    desc: {
      vi: "Khách sạn 25 tầng bên công viên hồ trung tâm, mặt đứng sân vườn giật cấp đưa mảng xanh lên cao.",
      en: "A 25-storey hotel beside the central lake park, its stepped garden façade carrying greenery upwards.",
      ko: "중앙 호수공원 옆 25층 호텔로, 계단식 정원 입면이 녹지를 위로 끌어올립니다.",
    },
  },
  lt1: { thumb: "/img/amenities/lt1.jpg", photos: ["/img/amenities/lt1-wide.jpg"] },
  lt2: { thumb: "/img/amenities/lt2.jpg", photos: ["/img/amenities/lt2-wide.jpg"] },
  mall: {
    thumb: "/img/amenities/mall.jpg",
    photos: ["/img/amenities/central-park.jpg", "/img/amenities/mall-wide.jpg"],
  },
  banquet: { thumb: "/img/amenities/banquet.jpg", photos: ["/img/amenities/banquet-wide.jpg"] },
};

/* Nhãn trên mặt bằng: tâm và bề rộng tối thiểu (che nhãn có sẵn trong ảnh) */
export const LABELS: { group: GroupId; item?: ItemId; x: number; y: number; w: number; name: Record<Lang, string> }[] = [
  { group: "education", x: 725.5, y: 134, w: 80, name: { vi: "Trường liên cấp", en: "School", ko: "통합학교" } },
  { group: "landscape", item: "banquet", x: 637.5, y: 281, w: 71, name: { vi: "Royal Banquet", en: "Royal Banquet", ko: "로열 연회장" } },
  { group: "commerce", item: "lt2", x: 765.5, y: 304.5, w: 85, name: { vi: "Landmark Tower 2", en: "Landmark Tower 2", ko: "랜드마크 타워 2" } },
  { group: "commerce", item: "hotel", x: 712.5, y: 330, w: 53, name: { vi: "Khách sạn", en: "Hotel", ko: "호텔" } },
  { group: "commerce", item: "mall", x: 639, y: 373.5, w: 31, name: { vi: "TTTM", en: "Mall", ko: "쇼핑몰" } },
  { group: "education", x: 598, y: 576, w: 44, name: { vi: "Mầm non", en: "Nursery", ko: "유치원" } },
  { group: "commerce", item: "lt1", x: 349.5, y: 604, w: 85, name: { vi: "Landmark Tower 1", en: "Landmark Tower 1", ko: "랜드마크 타워 1" } },
];

export type AmenityView = { group: GroupId; item?: ItemId };

/* Trạng thái trang Tiện ích, cùng quy tắc với trang Phân khu (xem ZoneSelection):
   - Bấm trong nội dung trang (thẻ, bản đồ): mở trang của mục đó, ở cả hai chế độ (openView).
   - Bấm ở cột menu: chế độ Đơn mở trang; chế độ Nhiều chỉ bật/tắt dấu tích (toggle...). */
export type AmenitySelection = {
  multi: boolean;
  ids: GroupId[]; /* các nhóm đang tích */
  items: ItemId[]; /* các hạng mục đang tích */
  open: GroupId | null; /* nhóm đang mở danh sách trong cột menu */
  view: AmenityView | null; /* null: trang Tổng quan tiện ích */
};

export const NO_AMENITY: AmenitySelection = { multi: false, ids: [], items: [], open: null, view: null };

const flip = <T,>(list: T[], x: T) => (list.includes(x) ? list.filter((y) => y !== x) : [...list, x]);
const add = <T,>(list: T[], x: T) => (list.includes(x) ? list : [...list, x]);

/* Mở trang của một nhóm hoặc hạng mục. Chế độ Đơn tích theo trang; chế độ Nhiều giữ nguyên các mục đã tích */
export function goTo(sel: AmenitySelection, group: GroupId, item?: ItemId): AmenitySelection {
  const view = { group, item };
  if (sel.multi) return { ...sel, open: group, view };
  return { multi: false, ids: item ? [] : [group], items: item ? [item] : [], open: group, view };
}

/* Bấm một mục trong nội dung trang: mở trang, chế độ Nhiều thì tích thêm */
export function openView(sel: AmenitySelection, group: GroupId, item?: ItemId): AmenitySelection {
  const next = goTo(sel, group, item);
  if (!sel.multi) return next;
  return item ? { ...next, items: add(sel.items, item) } : { ...next, ids: add(sel.ids, group) };
}

export function toggleGroup(sel: AmenitySelection, group: GroupId): AmenitySelection {
  if (!sel.multi) return sel.view?.group === group && !sel.view.item ? NO_AMENITY : goTo(sel, group);
  const expand = !sel.ids.includes(group) && GROUPS.some((g) => g.id === group && g.items.length > 0);
  return { ...sel, ids: flip(sel.ids, group), open: expand ? group : sel.open };
}

export function toggleItem(sel: AmenitySelection, group: GroupId, item: ItemId): AmenitySelection {
  if (!sel.multi) return sel.view?.item === item ? goTo(sel, group) : goTo(sel, group, item);
  return { ...sel, items: flip(sel.items, item) };
}

export function toggleOpen(sel: AmenitySelection, group: GroupId): AmenitySelection {
  return { ...sel, open: sel.open === group ? null : group };
}

/* Đổi chế độ mà vẫn ở nguyên trang */
export function setMulti(sel: AmenitySelection, multi: boolean): AmenitySelection {
  if (multi) return { ...sel, multi };
  if (sel.view) return goTo({ ...sel, multi }, sel.view.group, sel.view.item);
  const ids = sel.ids.slice(-1);
  return { ...sel, multi, ids, items: ids.length ? [] : sel.items.slice(-1) };
}

/* Nút Quay lại: hạng mục → nhóm → Tổng quan → bỏ tích → null (rời trang) */
export function stepBack(sel: AmenitySelection): AmenitySelection | null {
  if (sel.view?.item) return goTo(sel, sel.view.group);
  if (sel.view) return sel.multi ? { ...sel, view: null } : NO_AMENITY;
  if (sel.ids.length || sel.items.length) return { ...NO_AMENITY, multi: sel.multi };
  return null;
}
