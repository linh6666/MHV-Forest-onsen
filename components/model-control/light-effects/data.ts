import { BLOCKS as AMENITIES } from "../amenities/blocks";
import { BLOCKS as BUILDINGS } from "../products/blocks";
import type { Lang } from "../types";
import type { TypeId } from "../zones/data";

export type EffectId = "growth" | "spread" | "journey" | "breath" | "random";

/* Một mảng đèn trên bản đồ minh hoạ */
export type Lamp = { key: string; d: string; axis?: boolean; zone?: number; type?: TypeId; group?: string };

/* Hai trục đường chính: Royal Avenue và trục ngang qua trung tâm */
const AXES = ["M296,592L846,302", "M516,216L694,540"];

/* Hạng mục Thương mại, Cảnh quan nằm trong zone nào (dùng cho hiệu ứng Hành trình) */
const ITEM_ZONE: Record<string, number> = { lt1: 2, lt2: 3, hotel: 3, mall: 3, banquet: 3 };

export const LAMPS: Lamp[] = [
  ...AXES.map((d, i) => ({ key: `axis-${i}`, d, axis: true })),
  ...AMENITIES.map((b) => ({
    key: `${b.group}-${b.item ?? "all"}`,
    d: b.d,
    group: b.group,
    zone: b.item && ITEM_ZONE[b.item],
  })),
  ...BUILDINGS.map((b) => ({ key: `${b.id}-${b.zone}`, d: b.d, type: b.id, zone: b.zone })),
];

type Effect = {
  id: EffectId;
  name: Record<Lang, string>;
  desc: Record<Lang, string>;
  steps: number; /* số bước trong một vòng */
  ms: number; /* thời gian mỗi bước */
  isLit: (lamp: Lamp, step: number) => boolean;
};

/* Hiệu ứng phát triển: mảng nào sáng từ bước mấy; các bước sau giữ nguyên các mảng đã sáng */
const GROWTH: ((l: Lamp) => boolean | undefined)[] = [
  (l) => l.axis,
  (l) => l.group === "traffic",
  (l) => l.group === "landscape",
  (l) => l.group === "commerce",
  (l) => l.type === "shophouse",
  (l) => l.type === "townhouse",
  (l) => l.type === "semi" || l.type === "detached",
  (l) => l.type === "highrise" || l.type === "social",
  () => true,
];

const SPREAD: TypeId[][] = [["shophouse"], ["townhouse"], ["semi"], ["detached"], ["highrise", "social"]];

/* Số "ngẫu nhiên" cố định theo mảng và bước, để mỗi lần vẽ lại không bị nhảy */
const noise = (i: number, step: number) => {
  const x = Math.sin(i * 127.1 + step * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const EFFECTS: Effect[] = [
  {
    id: "growth",
    name: { vi: "Hiệu ứng phát triển", en: "Growth effect", ko: "성장 효과" },
    desc: {
      vi: "Kể câu chuyện phát triển đô thị từ hai trục đường chính đến toàn bộ công trình.",
      en: "Tells the story of the city growing from its two main axes to every building.",
      ko: "두 개의 주요 도로축에서 전체 건물까지 도시가 성장하는 이야기를 들려줍니다.",
    },
    steps: 13,
    ms: 1000,
    isLit: (l, step) => step < 12 && GROWTH.slice(0, step + 1).some((f) => f(l)),
  },
  {
    id: "spread",
    name: { vi: "Hiệu ứng lan toả", en: "Spread effect", ko: "확산 효과" },
    desc: {
      vi: "Lần lượt giới thiệu từng loại hình công trình.",
      en: "Introduces each building type in turn.",
      ko: "건물 유형을 차례로 소개합니다.",
    },
    steps: SPREAD.length,
    ms: 2200,
    isLit: (l, step) => Boolean(l.type && SPREAD[step].includes(l.type)),
  },
  {
    id: "journey",
    name: { vi: "Hành trình", en: "Journey", ko: "여정" },
    desc: {
      vi: "Dẫn khách đi qua từng phân khu của dự án.",
      en: "Guides guests through each zone of the project.",
      ko: "프로젝트의 각 구역으로 손님을 안내합니다.",
    },
    steps: 4,
    ms: 2600,
    isLit: (l, step) => l.zone === step + 1,
  },
  {
    id: "breath",
    name: { vi: "Nhịp thở", en: "Breathing", ko: "호흡" },
    desc: {
      vi: "Toàn bộ đèn sáng dần, giữ rồi tắt dần.",
      en: "All lights fade in, hold, then fade out.",
      ko: "모든 조명이 서서히 켜지고 유지된 뒤 서서히 꺼집니다.",
    },
    steps: 3,
    ms: 2400,
    isLit: (l, step) => !l.axis && step < 2,
  },
  {
    id: "random",
    name: { vi: "Ngẫu nhiên", en: "Random", ko: "무작위" },
    desc: {
      vi: "Đèn bật ngẫu nhiên theo loại công trình trên toàn dự án.",
      en: "Lights switch on at random by building type across the project.",
      ko: "프로젝트 전체에서 건물 유형별로 조명이 무작위로 켜집니다.",
    },
    steps: 24,
    ms: 900,
    isLit: (l, step) => !l.axis && l.group !== "traffic" && noise(LAMPS.indexOf(l), step) < 0.42,
  },
];
