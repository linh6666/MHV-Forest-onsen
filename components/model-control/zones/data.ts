import type { Lang } from "../types";

export type TypeId = "shophouse" | "townhouse" | "semi" | "detached" | "highrise" | "social";

/* Số liệu một loại hình trong zone; mục nào chưa có thì bỏ trống, giao diện tự ẩn */
/* Thông số kỹ thuật của một dạng căn; khoảng số viết "nhỏ nhất – lớn nhất", đơn vị m² hoặc m */
export type UnitSpec = {
  kind: "corner" | "standard" /* căn góc, căn tiêu chuẩn */;
  area?: string /* diện tích đất */;
  lot?: string /* kích thước lô */;
  built?: string /* diện tích xây dựng */;
  gross?: string /* tổng diện tích sàn */;
  floors?: number;
};

export type ZoneType = {
  specs?: UnitSpec[]; /* có thì tab Thông số căn chia cột theo dạng căn */
  id: TypeId;
  units?: number; /* số căn */
  area?: string; /* diện tích, m² */
  towers?: number; /* số toà */
  floors?: number | string; /* số tầng, có thể là khoảng "10–25" */
};

export type Zone = {
  id: number;
  name: string;
  phase: number;
  color: string;
  types: ZoneType[];
  desc?: Record<Lang, string>;
  photo?: string; /* ảnh lớn ở trang chi tiết zone */
  aerial: string; /* cận cảnh zone, cắt từ ảnh phối cảnh tổng thể */
  /* Tâm ký hiệu và ranh giới zone, toạ độ theo ảnh mặt bằng MAP_W × MAP_H */
  x: number;
  y: number;
  outline: string;
  /* Vị trí ký hiệu trên ảnh phối cảnh, tính theo % ảnh */
  px: number;
  py: number;
};

/* Ảnh minh hoạ theo loại hình */
export const TYPE_PHOTOS: Partial<Record<TypeId, string>> = {
  shophouse: "/img/zones/shophouse.jpg",
  townhouse: "/img/zones/townhouse.jpg",
  semi: "/img/zones/semi.jpg",
  highrise: "/img/zones/highrise.jpg",
  detached: "/img/zones/detached-aerial.jpg",
  social: "/img/zones/social-aerial.jpg",
};

/* Hình trên trang loại hình, mỗi tab một danh sách ảnh; chưa có thì bỏ trống.
   Tab Phối cảnh tự thêm ảnh cận cảnh (aerial) của zone đang xem vào cuối */
/* view: phối cảnh, plan: mặt bằng, front: mặt đứng, real: ảnh chụp thực tế */
export type Gallery = { view?: string[]; plan?: string[]; front?: string[]; real?: string[] };

/* Thông tin chung của loại hình, giống nhau ở mọi zone */
export const TYPE_INFO: Partial<
  Record<TypeId, { floors?: number; desc?: Record<Lang, string>; gallery?: Gallery }>
> = {
  shophouse: {
    floors: 4,
    desc: {
      vi: "Nhà phố thương mại 4 tầng – kinh doanh ở tầng trệt, ban công và sân hiên hướng phố ở các tầng trên.",
      en: "Four-storey commercial townhouses – business on the ground floor, balconies and street-facing terraces above.",
      ko: "4층 상가주택 – 1층은 상업 공간, 위층에는 거리를 향한 발코니와 테라스가 있습니다.",
    },
    gallery: { view: ["/img/zones/shophouse-front.jpg", "/img/zones/shophouse-aerial.jpg"] },
  },
  townhouse: {
    gallery: { view: ["/img/zones/zone-1-large.jpg", "/img/zones/townhouse-aerial.jpg"] },
  },
  semi: {
    desc: {
      vi: "Biệt thự song lập – nơi kiến trúc đương đại gặp gỡ nhịp sống đô thị thượng lưu. Từng đường nét mặt tiền được chế tác tỉ mỉ như một tác phẩm nghệ thuật, từng không gian bên trong ngập tràn ánh sáng tự nhiên và tiện nghi tinh tuyển. Một chốn riêng tư để gia đình thăng hoa, một vị thế để chủ nhân khẳng định đẳng cấp giữa lòng FO;RES Starlake.",
      en: "Semi-detached villas – where contemporary architecture meets upscale city living. Every line of the façade is crafted like a work of art, and every room is filled with natural light and fine amenities. A private retreat for the family, and a statement of standing at the heart of FO;RES Starlake.",
      ko: "듀플렉스 빌라 – 현대 건축과 품격 있는 도시 생활이 만나는 곳입니다. 외관의 선 하나하나를 예술 작품처럼 섬세하게 다듬었고, 실내는 자연광과 엄선된 편의시설로 가득합니다. 가족을 위한 사적인 안식처이자 FO;RES Starlake 중심에서 품격을 보여주는 공간입니다.",
    },
    gallery: { view: ["/img/zones/semi-aerial.jpg", "/img/zones/semi-aerial-2.jpg"] },
  },
  detached: {
    gallery: { view: ["/img/zones/detached-aerial.jpg", "/img/zones/detached-aerial-2.jpg"] },
  },
  highrise: {
    gallery: { view: ["/img/img_1.jpg", "/img/zones/highrise-aerial.jpg"] },
  },
  social: {
    gallery: { view: ["/img/zones/social-aerial.jpg"] },
  },
};

/* Kích thước gốc của ảnh /img/zones-masterplan.png */
/* Các ảnh mặt bằng đã làm mờ dần ở mép để đường không bị cụt; thay ảnh mới thì nên làm tương tự */
export const MAP_W = 1190;
export const MAP_H = 806;

/* Vùng bản đồ luôn phải thấy đủ (trọn dự án, bỏ bớt lề trống hai bên). Dùng với preserveAspectRatio "xMidYMid meet":
   khung rộng thì vừa theo chiều cao, khung hẹp thì tự thu nhỏ chứ không cắt mất hai bên */
export const MAP_VIEW = `160 0 870 ${MAP_H}`;

/* Dòng nguồn ở góc bản đồ */
export const MAP_CAPTION: Record<Lang, string> = {
  vi: "Mặt bằng: FO;RES Starlake Masterplan · QHCT 1/500",
  en: "Site plan: FO;RES Starlake Masterplan · Detailed plan 1/500",
  ko: "배치도: FO;RES Starlake Masterplan · 상세계획 1/500",
};

export const ZONES: Zone[] = [
  {
    id: 1,
    name: "Metropolitan Green Haven",
    phase: 1,
    color: "#5baa90",
    types: [
      { id: "shophouse", units: 104, area: "102 – 162" },
      { id: "townhouse", units: 171, area: "102 – 227" },
      {
        id: "semi",
        units: 58,
        area: "204 – 288",
        specs: [
          { kind: "corner", area: "237.23 – 256.72", lot: "15.97 m × 17 m", built: "121.63 – 121.67", gross: "339.81 – 340.3", floors: 3 },
          { kind: "standard", area: "204 – 288.46", lot: "12 m × 17 m", built: "121.63 – 121.67", gross: "339.81 – 340.3", floors: 3 },
        ],
      },
      { id: "highrise", towers: 2, floors: 25 },
    ],
    desc: {
      vi: "Cửa ngõ phía đông của trục Royal Avenue – dãy shophouse, làng nhà phố Crown Village, biệt thự song lập hướng công viên tuyến tính và nhà văn hoá – thể thao.",
      en: "The eastern gateway of Royal Avenue – a row of shophouses, the Crown Village townhouses, semi-detached villas facing the linear park, and a culture and sports centre.",
      ko: "로열 애비뉴의 동쪽 관문 – 샵하우스 거리, 크라운 빌리지 타운하우스, 선형 공원을 향한 듀플렉스 빌라와 문화·체육 센터.",
    },
    photo: "/img/zones/zone-1-large.jpg",
    aerial: "/img/zones/zone-1-aerial.jpg",
    x: 781.5,
    y: 401,
    outline:
      "635.5,422 754,358 766.5,361.5 770,349 842,309.5 850.5,312 854.5,298.5 879,286 925,371 952,357 957.5,362.5 943,372 947.5,382.5 907,406 894,378 873,389 864.5,386.5 862.5,394.5 852,400.5 843,398 841,406 830.5,412 822.5,409.5 820.5,417 810.5,422.5 794,418 805.5,447.5 687.5,521 685.5,516 688.5,505.5 678,502 673.5,493 676,483.5 666.5,481 658.5,467 661,457.5 652.5,455 636,426",
    px: 53.4,
    py: 63,
  },
  {
    id: 2,
    name: "Metropolitan Green Haven",
    phase: 1,
    color: "#d99a80",
    types: [{ id: "shophouse", units: 129, area: "102 – 228" }, { id: "townhouse", units: 333 }, { id: "semi", units: 58 }, { id: "highrise" }],
    photo: "/img/zones/zone-2-aerial.jpg",
    aerial: "/img/zones/zone-2-aerial.jpg",
    x: 484.8,
    y: 583,
    outline:
      "311.5,599.5 314.5,594.5 364.5,569.5 375,573 378.5,561.5 426,537 439,541 442.5,528.5 509.5,491.5 520.5,495 523.5,483 618,432 623.5,433.5 638.5,462.5 636.5,471.5 646,475 653,489 651,498.5 660.5,502 665,510.5 662,521.5 673,524.5 675.5,528.5 632,555.5 639.5,568 598.5,593 598.5,600 571,612.5 537.5,560 504,580.5 491,602.5 516,663 379.5,745 377,740 379,734 344.5,670.5 348,659 338,656",
    px: 38.9,
    py: 55.2,
  },
  {
    id: 3,
    name: "The Eco Centerpoint",
    phase: 2,
    color: "#d57f5b",
    types: [
      { id: "shophouse", units: 23, area: "108 – 223" },
      { id: "semi", units: 80 },
      { id: "highrise", towers: 2 },
    ],
    photo: "/img/zones/zone-3-aerial.jpg",
    aerial: "/img/zones/zone-3-aerial.jpg",
    x: 674.2,
    y: 254,
    outline:
      "526,225 528,220.5 643.5,155.5 656.5,159.5 660,146 760.5,89.5 773,86.5 783,89.5 790,97.5 796.5,127 715,172.5 770,273 826,238 832,241.5 829,262.5 820.5,285 805.5,303.5 790.5,315 761,332 748,328 744.5,340.5 628,404.5 623,402.5 605.5,370.5 608.5,359.5 598,356.5 553.5,275 556,264 545.5,261 539,250 542,240 532.5,237",
    px: 65.9,
    py: 52.5,
  },
  {
    id: 4,
    name: "The Aqua Retreat",
    phase: 2,
    color: "#5f7b9a",
    types: [{ id: "shophouse", units: 98, area: "108 – 184" }, { id: "detached", units: 348, area: "153 – 397" }, { id: "social" }],
    photo: "/img/zones/zone-4-aerial.jpg",
    aerial: "/img/zones/zone-4-aerial.jpg",
    x: 414.5,
    y: 399.5,
    outline:
      "273.5,314.5 275.5,309.5 322.5,296 335.5,302.5 340.5,291 452,261 473,251.5 509,231.5 513.5,233.5 558,316 555,326 566.5,329.5 610,410 609,415 514,466.5 503,463.5 500,474.5 432.5,511.5 419.5,507.5 416,520.5 305,578.5 300.5,576.5 246,461.5 233,425 235,420.5 303.5,394 292.5,363 295.5,355.5 288,351.5",
    px: 43.7,
    py: 36,
  },
];

export const TYPE_NAMES: Record<Lang, Record<TypeId, string>> = {
  vi: {
    shophouse: "Shophouse",
    townhouse: "Nhà phố (Townhouse)",
    semi: "Biệt thự song lập",
    detached: "Biệt thự đơn lập",
    highrise: "Căn hộ cao tầng",
    social: "Nhà ở xã hội",
  },
  en: {
    shophouse: "Shophouse",
    townhouse: "Townhouse",
    semi: "Semi-detached Villa",
    detached: "Detached Villa",
    highrise: "High-rise Apartment",
    social: "Social Housing",
  },
  ko: {
    shophouse: "샵하우스",
    townhouse: "타운하우스",
    semi: "듀플렉스 빌라",
    detached: "단독 빌라",
    highrise: "고층 아파트",
    social: "사회주택",
  },
};

/* Dòng số liệu ngắn, ví dụ "104 căn" hoặc "2 toà"; rỗng nếu chưa có số liệu */
export function countLabel(lang: Lang, t: ZoneType): string {
  if (t.units) return { vi: `${t.units} căn`, en: `${t.units} units`, ko: `${t.units}세대` }[lang];
  if (t.towers) return { vi: `${t.towers} toà`, en: `${t.towers} towers`, ko: `${t.towers}개 동` }[lang];
  return "";
}

/* Dòng số liệu đầy đủ, ví dụ "104 căn · 102 – 162 m²" */
export function factLabel(lang: Lang, t: ZoneType): string {
  const floors = t.floors && { vi: `${t.floors} tầng`, en: `${t.floors} floors`, ko: `${t.floors}층` }[lang];
  return [countLabel(lang, t), t.area && `${t.area} m²`, floors].filter(Boolean).join(" · ");
}

export function phaseLabel(lang: Lang, z: Zone): string {
  const phase = { vi: `Giai đoạn ${z.phase}`, en: `Phase ${z.phase}`, ko: `${z.phase}단계` }[lang];
  return `Zone 0${z.id} · ${phase}`;
}

export type PickedType = { zone: number; id: TypeId };

/* Trang đang xem: có id là trang loại hình, không có id là trang chi tiết zone */
export type ZoneView = { zone: number; id?: TypeId };

/* Trạng thái trang Phân khu. "Mục đang tích" (ids, types) tách riêng với "trang đang xem" (view):
   - Bấm trong nội dung trang (thẻ, bản đồ): mở trang của mục đó, ở cả hai chế độ (openItem).
   - Bấm ở cột menu: chế độ Đơn (multi = false) mở trang của mục đó;
     chế độ Nhiều (multi = true) chỉ bật/tắt dấu tích, trang đang xem giữ nguyên (toggle...).
     Riêng khi đang ở trang loại hình, chọn loại hình nào thì trang nhảy theo loại hình đó (toggleType). */
export type ZoneSelection = {
  multi: boolean;
  ids: number[]; /* các zone đang tích */
  types: PickedType[]; /* các loại hình đang tích */
  open: number | null; /* zone đang mở danh sách loại hình trong cột menu */
  view?: ZoneView | null; /* null: trang Tổng quan phân khu */
};

export const NO_ZONE: ZoneSelection = { multi: false, ids: [], types: [], open: null, view: null };

export function hasType(sel: ZoneSelection, zone: number, id: TypeId): boolean {
  return sel.types.some((x) => x.zone === zone && x.id === id);
}

/* Mở trang của một zone hoặc loại hình. Chế độ Đơn tích theo trang; chế độ Nhiều giữ nguyên các mục đã tích */
export function goTo(sel: ZoneSelection, zone: number, id?: TypeId): ZoneSelection {
  const view: ZoneView = { zone, id };
  if (sel.multi) return { ...sel, open: zone, view };
  return { multi: false, ids: [zone], types: id ? [{ zone, id }] : [], open: zone, view };
}

/* Bấm một mục trong nội dung trang: mở trang của mục đó, chế độ Nhiều thì tích thêm mục đó */
export function openItem(sel: ZoneSelection, zone: number, id?: TypeId): ZoneSelection {
  const next = goTo(sel, zone, id);
  if (!sel.multi) return next;
  if (id) return hasType(sel, zone, id) ? next : { ...next, types: [...sel.types, { zone, id }] };
  return sel.ids.includes(zone) ? next : { ...next, ids: [...sel.ids, zone] };
}

export function toggleZone(sel: ZoneSelection, id: number): ZoneSelection {
  if (!sel.multi) return sel.view?.zone === id ? NO_ZONE : goTo(sel, id);
  if (sel.ids.includes(id)) return { ...sel, ids: sel.ids.filter((x) => x !== id) };
  return { ...sel, ids: [...sel.ids, id], open: id };
}

export function toggleType(sel: ZoneSelection, zone: number, id: TypeId): ZoneSelection {
  if (!sel.multi) return sel.view?.zone === zone && sel.view.id === id ? goTo(sel, zone) : goTo(sel, zone, id);
  const types = sel.types.filter((x) => x.zone !== zone || x.id !== id);
  if (sel.view?.id) {
    /* Bấm lại đúng mục đang xem: bỏ tích và về mục tích gần nhất còn lại (hết mục thì ở nguyên trang) */
    if (hasType(sel, zone, id) && sel.view.zone === zone && sel.view.id === id) {
      const last = types.at(-1);
      return last ? goTo({ ...sel, types }, last.zone, last.id) : { ...sel, types };
    }
    return openItem(sel, zone, id);
  }
  if (hasType(sel, zone, id)) return { ...sel, types };
  return { ...sel, types: [...sel.types, { zone, id }], open: zone };
}

/* Mở/đóng danh sách loại hình của một zone mà không đổi lựa chọn */
export function toggleOpen(sel: ZoneSelection, id: number): ZoneSelection {
  return { ...sel, open: sel.open === id ? null : id };
}

/* Đổi chế độ mà vẫn ở nguyên trang. Về Đơn thì chỉ giữ mục của trang đang xem;
   ở trang Tổng quan thì giữ mục tích sau cùng */
export function setMulti(sel: ZoneSelection, multi: boolean): ZoneSelection {
  if (multi) return { ...sel, multi };
  if (sel.view) return goTo({ ...sel, multi }, sel.view.zone, sel.view.id);
  const ids = sel.ids.slice(-1);
  return { ...sel, multi, ids, types: ids.length ? [] : sel.types.slice(-1) };
}

/* Nút Quay lại: trang loại hình → trang zone → Tổng quan → bỏ tích → null (rời trang Phân khu) */
export function stepBack(sel: ZoneSelection): ZoneSelection | null {
  if (sel.view?.id) return goTo(sel, sel.view.zone);
  if (sel.view) return sel.multi ? { ...sel, view: null } : NO_ZONE;
  if (sel.ids.length || sel.types.length) return { ...NO_ZONE, multi: sel.multi };
  return null;
}
