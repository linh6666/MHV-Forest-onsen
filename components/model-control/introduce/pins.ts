import type { Lang } from "../types";

type Dir = "u" | "d" | "r" | "l";

/* Kích thước gốc của ảnh phối cảnh — toạ độ điểm ghim tính theo ảnh này */
export const IMG_W = 2304;
export const IMG_H = 1382;

/* [mã, x, y, hướng nhãn]  — u: trên, d: dưới, r: phải, l: trái */
export const PINS: [string, number, number, Dir][] = [
  ["lt1", 565, 470, "u"],
  ["th", 535, 665, "d"],
  ["sh", 800, 622, "d"],
  ["dv", 1130, 520, "u"],
  ["res", 1055, 655, "u"],
  ["banquet", 1410, 655, "u"],
  ["mall", 1240, 722, "d"],
  ["hotel", 1398, 778, "d"],
  ["lt2", 1518, 770, "r"],
  ["sdv", 1125, 894, "r"],
];

export const PIN_NAMES: Record<Lang, Record<string, string>> = {
  vi: {
    lt1: "Landmark Tower 1",
    th: "Nhà phố",
    sh: "Shophouse",
    dv: "Biệt thự đơn lập",
    res: "Căn hộ cao tầng",
    banquet: "Royal Banquet",
    mall: "Trung tâm thương mại",
    hotel: "Khách sạn",
    lt2: "Landmark Tower 2",
    sdv: "Biệt thự song lập",
  },
  en: {
    lt1: "Landmark Tower 1",
    th: "Townhouse",
    sh: "Shophouse",
    dv: "Detached Villa",
    res: "High-rise Apartment",
    banquet: "Royal Banquet",
    mall: "Shopping Mall",
    hotel: "Hotel",
    lt2: "Landmark Tower 2",
    sdv: "Semi-detached Villa",
  },
  ko: {
    lt1: "랜드마크 타워 1",
    th: "타운하우스",
    sh: "샵하우스",
    dv: "단독 빌라",
    res: "고층 아파트",
    banquet: "로열 연회장",
    mall: "쇼핑몰",
    hotel: "호텔",
    lt2: "랜드마크 타워 2",
    sdv: "듀플렉스 빌라",
  },
};
