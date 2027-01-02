import type { Lang } from "../../types";
import { countLabel, type UnitSpec, type ZoneType } from "../data";

type Row = "area" | "lot" | "built" | "gross" | "floors";

const T: Record<Lang, Record<Row | UnitSpec["kind"] | "title" | "all" | "total" | "none", string>> = {
  vi: {
    title: "Thông số kỹ thuật",
    corner: "Căn góc",
    standard: "Căn tiêu chuẩn",
    all: "Tất cả các căn",
    area: "Diện tích đất",
    lot: "Kích thước lô",
    built: "Diện tích xây dựng",
    gross: "Tổng diện tích sàn",
    floors: "Số tầng",
    total: "Tổng số",
    none: "Đang cập nhật",
  },
  en: {
    title: "Specifications",
    corner: "Corner unit",
    standard: "Standard unit",
    all: "All units",
    area: "Land area",
    lot: "Lot size",
    built: "Built-up area",
    gross: "Gross floor area",
    floors: "Floors",
    total: "Total",
    none: "Coming soon",
  },
  ko: {
    title: "기술 사양",
    corner: "코너 세대",
    standard: "표준 세대",
    all: "전체 세대",
    area: "대지 면적",
    lot: "필지 크기",
    built: "건축 면적",
    gross: "연면적",
    floors: "층수",
    total: "합계",
    none: "업데이트 중",
  },
};

const ROWS: Row[] = ["area", "lot", "built", "gross", "floors"];

type SpecsProps = { lang: Lang; type: ZoneType; floors?: number };

/* Tab Thông số căn: mỗi cột một dạng căn. Loại hình chưa có số liệu từng dạng thì gộp một cột,
   mục nào chưa có số thì ghi "Đang cập nhật" */
export default function Specs({ lang, type, floors }: SpecsProps) {
  const t = T[lang];
  const columns: { name: string; spec: Partial<Record<Row, string | number>> }[] = type.specs?.map((s) => ({
    name: t[s.kind],
    spec: s,
  })) ?? [{ name: t.all, spec: { area: type.area, floors: type.floors ?? floors } }];
  const count = countLabel(lang, type);

  return (
    <table className="type-specs">
      <caption>{t.title}</caption>
      <thead>
        <tr>
          <td />
          {columns.map((c) => (
            <th key={c.name} scope="col">
              {c.name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ROWS.map((row) => (
          <tr key={row} data-read>
            <th scope="row">{t[row]}</th>
            {columns.map(({ name, spec }) => {
              const value = spec[row];
              const unit = row === "lot" || row === "floors" ? "" : " m²";
              return (
                <td key={name} className={value ? undefined : "none"}>
                  {value ? `${value}${unit}` : t.none}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
      {count && (
        <tfoot>
          <tr data-read>
            <td colSpan={columns.length + 1}>
              {t.total}: {count}
            </td>
          </tr>
        </tfoot>
      )}
    </table>
  );
}
