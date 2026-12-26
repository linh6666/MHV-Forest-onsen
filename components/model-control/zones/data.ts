import type { Lang } from "../types";

type TypeId = "shophouse" | "townhouse" | "semi" | "detached" | "highrise" | "social";

export type Zone = {
  id: number;
  name: string;
  phase: number;
  color: string;
  types: TypeId[];
  /* Tâm ký hiệu và ranh giới zone, toạ độ theo ảnh mặt bằng MAP_W × MAP_H */
  x: number;
  y: number;
  outline: string;
};

/* Kích thước gốc của ảnh /img/zones-masterplan.png */
export const MAP_W = 1190;
export const MAP_H = 806;

export const ZONES: Zone[] = [
  {
    id: 1,
    name: "Metropolitan Green Haven",
    phase: 1,
    color: "#5baa90",
    types: ["shophouse", "townhouse", "semi", "highrise"],
    x: 781.5,
    y: 401,
    outline:
      "635.5,422 754,358 766.5,361.5 770,349 842,309.5 850.5,312 854.5,298.5 879,286 925,371 952,357 957.5,362.5 943,372 947.5,382.5 907,406 894,378 873,389 864.5,386.5 862.5,394.5 852,400.5 843,398 841,406 830.5,412 822.5,409.5 820.5,417 810.5,422.5 794,418 805.5,447.5 687.5,521 685.5,516 688.5,505.5 678,502 673.5,493 676,483.5 666.5,481 658.5,467 661,457.5 652.5,455 636,426",
  },
  {
    id: 2,
    name: "Metropolitan Green Haven",
    phase: 1,
    color: "#d99a80",
    types: ["shophouse", "townhouse", "semi", "highrise"],
    x: 484.8,
    y: 583,
    outline:
      "311.5,599.5 314.5,594.5 364.5,569.5 375,573 378.5,561.5 426,537 439,541 442.5,528.5 509.5,491.5 520.5,495 523.5,483 618,432 623.5,433.5 638.5,462.5 636.5,471.5 646,475 653,489 651,498.5 660.5,502 665,510.5 662,521.5 673,524.5 675.5,528.5 632,555.5 639.5,568 598.5,593 598.5,600 571,612.5 537.5,560 504,580.5 491,602.5 516,663 379.5,745 377,740 379,734 344.5,670.5 348,659 338,656",
  },
  {
    id: 3,
    name: "The Eco Centerpoint",
    phase: 2,
    color: "#d57f5b",
    types: ["shophouse", "semi", "highrise"],
    x: 674.2,
    y: 254,
    outline:
      "526,225 528,220.5 643.5,155.5 656.5,159.5 660,146 760.5,89.5 773,86.5 783,89.5 790,97.5 796.5,127 715,172.5 770,273 826,238 832,241.5 829,262.5 820.5,285 805.5,303.5 790.5,315 761,332 748,328 744.5,340.5 628,404.5 623,402.5 605.5,370.5 608.5,359.5 598,356.5 553.5,275 556,264 545.5,261 539,250 542,240 532.5,237",
  },
  {
    id: 4,
    name: "The Aqua Retreat",
    phase: 2,
    color: "#5f7b9a",
    types: ["shophouse", "detached", "social"],
    x: 414.5,
    y: 399.5,
    outline:
      "273.5,314.5 275.5,309.5 322.5,296 335.5,302.5 340.5,291 452,261 473,251.5 509,231.5 513.5,233.5 558,316 555,326 566.5,329.5 610,410 609,415 514,466.5 503,463.5 500,474.5 432.5,511.5 419.5,507.5 416,520.5 305,578.5 300.5,576.5 246,461.5 233,425 235,420.5 303.5,394 292.5,363 295.5,355.5 288,351.5",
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

/* Zone đang chọn. multi = false: chọn một zone; true: chọn nhiều zone cùng lúc */
export type ZoneSelection = { ids: number[]; multi: boolean };

export const NO_ZONE: ZoneSelection = { ids: [], multi: false };

export function toggleZone(sel: ZoneSelection, id: number): ZoneSelection {
  if (sel.ids.includes(id)) return { ...sel, ids: sel.ids.filter((x) => x !== id) };
  return { ...sel, ids: sel.multi ? [...sel.ids, id] : [id] };
}

/* Về chế độ chọn đơn thì chỉ giữ zone chọn sau cùng */
export function setMulti(sel: ZoneSelection, multi: boolean): ZoneSelection {
  return { multi, ids: multi ? sel.ids : sel.ids.slice(-1) };
}
