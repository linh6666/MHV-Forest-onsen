import type { Lang } from "../types";

export type ModeId = "day" | "dusk" | "night";

export const MODES: { id: ModeId; name: Record<Lang, string>; desc: Record<Lang, string> }[] = [
  {
    id: "day",
    name: { vi: "Sáng", en: "Day", ko: "낮" },
    desc: { vi: "Tắt toàn bộ đèn", en: "All lights off", ko: "모든 조명 끄기" },
  },
  {
    id: "dusk",
    name: { vi: "Chiều", en: "Dusk", ko: "저녁" },
    desc: { vi: "Chạy liên tiếp 5 hiệu ứng", en: "Runs all 5 effects", ko: "5가지 효과 연속 실행" },
  },
  {
    id: "night",
    name: { vi: "Tối", en: "Night", ko: "밤" },
    desc: { vi: "Bật toàn bộ đèn", en: "All lights on", ko: "모든 조명 켜기" },
  },
];
