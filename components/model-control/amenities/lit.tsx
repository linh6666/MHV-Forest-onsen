import { useId } from "react";
import { MAP_H, MAP_W } from "../zones/data";
import { BLOCKS } from "./blocks";
import { GROUPS } from "./data";

/* Mặt bằng nền nhạt với các mảng đang sáng, dùng cho trang nhóm và bản đồ vị trí của hạng mục */
export default function LitPlan({ lit }: { lit: typeof BLOCKS }) {
  const clip = useId();

  return (
    <>
      {/* Nền phủ rộng hơn ảnh để hai mép khung không lệch màu */}
      <rect x={-MAP_W} width={MAP_W * 3} height={MAP_H} fill="#edf1ee" />
      <image href="/img/amenities/masterplan-soft.png" width={MAP_W} height={MAP_H} />
      {lit
        .filter((b) => b.group !== "commerce")
        .map((b) => (
          <path
            key={b.group + (b.item ?? "")}
            className="amen-lit"
            d={b.d}
            fillRule="evenodd"
            fill={GROUPS.find((g) => g.id === b.group)?.lit}
          />
        ))}
      {/* Nhóm Thương mại có ảnh sáng riêng, thấy cả hình khối công trình */}
      <clipPath id={clip}>
        <path
          d={lit
            .filter((b) => b.group === "commerce")
            .map((b) => b.d)
            .join("")}
        />
      </clipPath>
      <image
        href="/img/amenities/commerce-lit.png"
        width={MAP_W}
        height={MAP_H}
        clipPath={`url(#${clip})`}
        pointerEvents="none"
      />
    </>
  );
}
