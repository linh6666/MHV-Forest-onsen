import { MAP_H, MAP_VIEW } from "../zones/data";

const RATIO = 870 / MAP_H; /* tỉ lệ khung nhìn mặc định (MAP_VIEW) */
const MIN_W = 480; /* không phóng quá gần vì ảnh mặt bằng sẽ vỡ nét */

/* Tâm xoay bản đồ, trùng với transform-origin của .map-spin */
const CX = 595;
const CY = 403;

/* Khung nhìn phóng vào các hình đang chọn. shapes: chuỗi toạ độ "x,y x,y…" của polygon hoặc path;
   chưa chọn gì thì phóng vào giữa dự án. turn: góc bản đồ đang xoay (độ) */
export function focusView(shapes: string[], turn: number): string {
  const [cos, sin] = [Math.cos((turn * Math.PI) / 180), Math.sin((turn * Math.PI) / 180)];
  const pts = shapes.flatMap((s) =>
    [...s.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m) => {
      const [x, y] = [Number(m[1]) - CX, Number(m[2]) - CY];
      return [CX + x * cos - y * sin, CY + x * sin + y * cos];
    }),
  );
  if (!pts.length) return focusView(["340,200 840,620"], turn);

  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const w = Math.max((x1 - x0) * 1.15, (y1 - y0) * 1.15 * RATIO, MIN_W);
  if (w >= 870) return MAP_VIEW;
  const h = w / RATIO;
  return [(x0 + x1 - w) / 2, (y0 + y1 - h) / 2, w, h].map((n) => n.toFixed(1)).join(" ");
}
