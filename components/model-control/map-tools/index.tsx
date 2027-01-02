import { useEffect, useRef, useState, type CSSProperties, type Dispatch, type PointerEvent, type ReactNode, type SetStateAction } from "react";
import type { Lang } from "../types";
import "./map-tools.css";

/* Hướng Bắc trên bản đồ, tính bằng độ theo chiều kim đồng hồ từ phía trên.
   Ước lượng bằng cách so với bản đồ trong hình mẫu; có bản vẽ quy hoạch thì sửa lại cho đúng */
const NORTH = 0;

const T: Record<Lang, Record<"tools" | "labels" | "focus" | "expand" | "north" | "hint", string> & { dirs: string[] }> = {
  vi: { tools: "Công cụ bản đồ", labels: "Ẩn hiện nhãn", focus: "Phóng vào mục đang chọn", expand: "Mở rộng bản đồ", north: "La bàn", hint: "Kéo vòng hoặc lăn chuột để xoay bản đồ, nhấp đúp để trở về", dirs: ["B", "Đ", "N", "T"] },
  en: { tools: "Map tools", labels: "Show or hide labels", focus: "Zoom to selection", expand: "Expand map", north: "Compass", hint: "Drag around or scroll to rotate the map, double-click to reset", dirs: ["N", "E", "S", "W"] },
  ko: { tools: "지도 도구", labels: "이름표 표시 또는 숨기기", focus: "선택 항목 확대", expand: "지도 넓게 보기", north: "나침반", hint: "원을 따라 끌거나 휠을 굴려 지도를 회전하고, 두 번 클릭하면 원래대로 돌아갑니다", dirs: ["북", "동", "남", "서"] },
};

/* La bàn: nửa kim đỏ chỉ hướng Bắc. Di chuột vào thì phóng to và hiện đủ 4 hướng;
   kéo vòng quanh, lăn chuột hoặc bấm phím mũi tên thì xoay cả bản đồ, nhấp đúp để trở về */
export function Compass({ lang, turn, onTurn }: { lang: Lang; turn: number; onTurn: Dispatch<SetStateAction<number>> }) {
  const { north, hint, dirs } = T[lang];
  const box = useRef<SVGSVGElement>(null);
  const last = useRef<number | null>(null); /* góc của con trỏ quanh tâm la bàn khi đang kéo */
  const angle = NORTH + turn;

  /* Lăn chuột: gắn tay để chặn được trang cuộn theo */
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      onTurn((t) => t + Math.sign(e.deltaY) * 6);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [onTurn]);

  const pointerAngle = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI;
  };
  const stop = () => {
    last.current = null;
  };

  return (
    <svg
      ref={box}
      className="map-compass"
      viewBox="-50 -50 100 100"
      role="slider"
      aria-label={north}
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={((Math.round(turn) % 360) + 360) % 360}
      tabIndex={0}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        last.current = pointerAngle(e);
      }}
      onPointerMove={(e) => {
        if (last.current === null) return;
        const now = pointerAngle(e);
        const step = ((now - last.current + 540) % 360) - 180; /* đi qua mốc 180° không bị nhảy vòng */
        last.current = now;
        onTurn((t) => t + step);
      }}
      onPointerUp={stop}
      onPointerCancel={stop}
      onDoubleClick={() => onTurn((t) => Math.round(t / 360) * 360)}
      onKeyDown={(e) => {
        const step = { ArrowRight: 6, ArrowUp: 6, ArrowLeft: -6, ArrowDown: -6 }[e.key];
        if (!step) return;
        e.preventDefault();
        onTurn((t) => t + step);
      }}
    >
      <title>{hint}</title>
      <circle r="48" />
      <g transform={`rotate(${angle})`}>
        <path d="M8 -8L2 0L8 8L0 2L-8 8L-2 0L-8 -8L0 -2Z" className="cross" />
        <path d="M-13 0L0 -2.5L13 0L0 2.5Z" className="cross" />
        <path d="M0 -23L4.5 0H-4.5Z" className="n" />
        <path d="M0 23L4.5 0H-4.5Z" className="s" />
      </g>
      {dirs.map((d, i) => {
        const a = ((angle + i * 90) * Math.PI) / 180;
        return (
          <text key={d} x={(Math.sin(a) * 34).toFixed(2)} y={(-Math.cos(a) * 34).toFixed(2)} className={i ? undefined : "north"}>
            {d}
          </text>
        );
      })}
    </svg>
  );
}

/* Trạng thái các nút trên bản đồ */
export function useMapTools(showLabels = true) {
  const [labels, setLabels] = useState(showLabels);
  const [focus, setFocus] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [turn, setTurn] = useState(0);
  return { labels, setLabels, focus, setFocus, expanded, setExpanded, turn, setTurn };
}

/* Góc xoay, đặt trên khung .zones-map để .map-spin và .map-upright dùng */
export const turnStyle = (turn: number) => ({ "--turn": `${turn}deg` }) as CSSProperties;

/* Nhãn đặt tại (x, y): luôn đứng thẳng khi bản đồ xoay */
export function Upright({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <g className="map-upright" style={{ transformOrigin: `${x}px ${y}px` }}>
      {children}
    </g>
  );
}

type MapToolsProps = { lang: Lang; tools: ReturnType<typeof useMapTools>; compass?: boolean };

/* Cụm nút góc trên bên phải bản đồ: ẩn/hiện nhãn, phóng vào mục đang chọn, mở rộng bản đồ; bên dưới là la bàn */
export default function MapTools({ lang, tools, compass = true }: MapToolsProps) {
  const t = T[lang];
  const buttons = [
    {
      name: t.labels,
      on: tools.labels,
      set: tools.setLabels,
      icon: <path fillRule="evenodd" d="M3 4.5v7L12.5 21 21 12.5 11.5 3h-7A1.5 1.5 0 0 0 3 4.5zM7.5 9a1.6 1.6 0 1 1 0-3.2A1.6 1.6 0 0 1 7.5 9z" />,
    },
    {
      name: t.focus,
      on: tools.focus,
      set: tools.setFocus,
      icon: (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          d="M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM12 2v7M12 15v7M2 12h7M15 12h7"
        />
      ),
    },
    {
      name: t.expand,
      on: tools.expanded,
      set: tools.setExpanded,
      icon: (
        <path
          fillRule="evenodd"
          d="M12 2a4.6 4.6 0 0 0-4.6 4.6C7.4 10 12 15 12 15s4.6-5 4.6-8.4A4.6 4.6 0 0 0 12 2zM12 8.4a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM2 10.5l4.2-1.6c.5 1.3 1.2 2.5 1.9 3.6V20L2 22zM9.6 14.6L12 17.4l2.4-2.8V22l-4.8-2zM17.7 9.8L22 8v11.5L15.9 22v-9.5c.7-.9 1.3-1.8 1.8-2.7z"
        />
      ),
    },
  ];

  return (
    <div className="map-tools">
      <div role="group" aria-label={t.tools}>
        {buttons.map((b) => (
          <button
            key={b.name}
            type="button"
            className={b.on ? "on" : undefined}
            aria-pressed={b.on}
            aria-label={b.name}
            title={b.name}
            onClick={() => b.set(!b.on)}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              {b.icon}
            </svg>
          </button>
        ))}
      </div>
      {compass && <Compass lang={lang} turn={tools.turn} onTurn={tools.setTurn} />}
    </div>
  );
}
