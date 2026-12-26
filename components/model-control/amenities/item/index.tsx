import type { Lang } from "../../types";
import Showcase from "../../zones/showcase";
import { BLOCKS } from "../blocks";
import { GROUPS, ITEM_INFO, itemName, type ItemId } from "../data";
import LitPlan from "../lit";

const T: Record<Lang, Record<"kicker" | "view" | "wait", string>> = {
  vi: {
    kicker: "Tiện ích",
    view: "Phối cảnh",
    wait: "Vị trí riêng của hạng mục này đang được cập nhật; bản đồ đang tô sáng cả nhóm.",
  },
  en: {
    kicker: "Amenities",
    view: "Perspective",
    wait: "The exact location of this item is coming soon; the map highlights the whole group.",
  },
  ko: {
    kicker: "편의시설",
    view: "투시도",
    wait: "이 항목의 정확한 위치는 준비 중이며, 지도에는 그룹 전체가 표시됩니다.",
  },
};

/* Trang một hạng mục tiện ích: ảnh lớn, mô tả và vị trí trên sa bàn */
export default function AmenityItem({ lang, item }: { lang: Lang; item: ItemId }) {
  const t = T[lang];
  const group = GROUPS.find((g) => g.items.includes(item));
  if (!group) return null;

  const name = itemName(lang, item);
  const info = ITEM_INFO[item];
  const own = BLOCKS.filter((b) => b.item === item);
  const text = info?.desc?.[lang] ?? (own.length ? undefined : t.wait);

  return (
    <Showcase
      lang={lang}
      short
      place={name}
      kicker={`${t.kicker} · ${group.name[lang]}`}
      name={name}
      tabs={[{ id: "view", label: t.view, photos: info?.photos ?? [] }]}
      map={<LitPlan lit={own.length ? own : BLOCKS.filter((b) => b.group === group.id)} />}
    >
      {text && <p>{text}</p>}
    </Showcase>
  );
}
