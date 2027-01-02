import type { Lang } from "../../types";
import { MAP_H, MAP_W, TYPE_INFO, TYPE_NAMES, ZONES, countLabel, type Gallery, type PickedType } from "../data";
import Showcase from "../showcase";
import Specs from "../specs";

const TABS: (keyof Gallery)[] = ["view", "plan", "front", "real"];

const T: Record<Lang, Record<keyof Gallery | "specs" | "units" | "towers" | "floors" | "area", string>> = {
  vi: {
    view: "Phối cảnh",
    plan: "Mặt bằng",
    front: "Mặt đứng",
    real: "Ảnh thực tế",
    specs: "Thông số căn",
    units: "Số căn",
    towers: "Số toà",
    floors: "Số tầng",
    area: "Diện tích đất · nhỏ nhất – lớn nhất",
  },
  en: {
    view: "Perspective",
    plan: "Floor plan",
    front: "Elevation",
    real: "Actual photos",
    specs: "Unit specifications",
    units: "Units",
    towers: "Towers",
    floors: "Floors",
    area: "Land area · smallest – largest",
  },
  ko: {
    view: "투시도",
    plan: "평면도",
    front: "입면도",
    real: "실제 사진",
    specs: "세대 정보",
    units: "세대 수",
    towers: "동 수",
    floors: "층수",
    area: "대지 면적 · 최소 – 최대",
  },
};

type TypePageProps = {
  lang: Lang;
  picked: PickedType;
  onZone: (zone: number) => void; /* bấm thẻ của một zone khác */
};

/* Trang một loại hình trong zone: hình ảnh, số liệu, so sánh giữa các zone và vị trí */
export default function TypePage({ lang, picked, onZone }: TypePageProps) {
  const t = T[lang];

  const zone = ZONES.find((z) => z.id === picked.zone);
  const data = zone?.types.find((x) => x.id === picked.id);
  if (!zone || !data) return null;

  const info = TYPE_INFO[picked.id];
  const gallery: Gallery = { ...info?.gallery, view: [...(info?.gallery?.view ?? []), zone.aerial] };

  const stats = [
    { label: t.units, value: data.units },
    { label: t.towers, value: data.towers },
    { label: t.floors, value: data.floors ?? info?.floors },
    { label: t.area, value: data.area, unit: "m²" },
  ].filter((s) => s.value);

  return (
    <Showcase
      lang={lang}
      place={`Zone ${zone.id}`}
      kicker={`Zone ${zone.id} · ${zone.name}`}
      name={TYPE_NAMES[lang][picked.id]}
      desc={info?.desc?.[lang]}
      tabs={[
        ...TABS.map((id) => ({
          id,
          label: t[id],
          photos: gallery[id] ?? [],
          fit: id === "view" || id === "real" ? ("cover" as const) : ("contain" as const),
        })),
        { id: "specs", label: t.specs, photos: gallery.view ?? [], data: <Specs lang={lang} type={data} floors={info?.floors} /> },
      ]}
      map={
        <>
          <image href="/img/zones-masterplan.png" width={MAP_W} height={MAP_H} />
          <polygon points={zone.outline} />
        </>
      }
    >
      {stats.length > 0 && (
        <dl>
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                {s.value}
                {s.unit && <small>{s.unit}</small>}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <div className="type-zones">
        {ZONES.map((z) => {
          const other = z.types.find((x) => x.id === picked.id);
          if (!other) return null;
          const on = z.id === zone.id;
          return (
            <button
              key={z.id}
              type="button"
              className={on ? "on" : undefined}
              aria-current={on ? "true" : undefined}
              onClick={() => onZone(z.id)}
            >
              <b>Zone {z.id}</b>
              <span>{countLabel(lang, other)}</span>
              <span>{other.area && `${other.area} m²`}</span>
            </button>
          );
        })}
      </div>
    </Showcase>
  );
}
