import type { PickedType, TypeId, ZoneType } from "../zones/data";

/* Một loại hình sản phẩm: số liệu tổng của cả dự án và các zone có loại hình đó.
   Nhà ở xã hội (Zone 4) được xếp chung vào nhóm Căn hộ cao tầng */
export type Product = {
  id: TypeId;
  color: string; /* trùng màu các khối nhà trên mặt bằng */
  photo: string;
  total: ZoneType;
  items: PickedType[];
};

const inZones = (id: TypeId, ...zones: number[]): PickedType[] => zones.map((zone) => ({ zone, id }));

export const PRODUCTS: Product[] = [
  {
    id: "shophouse",
    color: "#e9a685",
    photo: "/img/products/shophouse.jpg",
    total: { id: "shophouse", units: 354, area: "102 – 228" },
    items: inZones("shophouse", 1, 2, 3, 4),
  },
  {
    id: "townhouse",
    color: "#f3dbc6",
    photo: "/img/products/townhouse.jpg",
    total: { id: "townhouse", units: 504, area: "96 – 227" },
    items: inZones("townhouse", 1, 2),
  },
  {
    id: "semi",
    color: "#a6d3c2",
    photo: "/img/products/semi.jpg",
    total: { id: "semi", units: 196, area: "204 – 288" },
    items: inZones("semi", 1, 2, 3),
  },
  {
    id: "detached",
    color: "#c69e91",
    photo: "/img/products/detached.jpg",
    total: { id: "detached", units: 348, area: "153 – 397" },
    items: inZones("detached", 4),
  },
  {
    id: "highrise",
    color: "#aabdd1",
    photo: "/img/products/highrise.jpg",
    total: { id: "highrise", towers: 17, floors: "10–25" },
    items: [...inZones("highrise", 1, 2, 3), ...inZones("social", 4)],
  },
];

/* Trạng thái trang Loại hình, cùng quy tắc với trang Phân khu (xem ZoneSelection):
   - Bấm trong nội dung trang (thẻ, zone, bản đồ): mở trang của mục đó, ở cả hai chế độ (openPick).
   - Bấm ở cột menu: chế độ Đơn mở trang; chế độ Nhiều chỉ bật/tắt dấu tích (toggle...).
     Riêng khi đang ở trang loại hình, chọn mục nào thì trang nhảy theo mục đó. */
export type ProductSelection = {
  multi: boolean;
  ids: TypeId[]; /* các loại hình đang tích */
  picks: PickedType[]; /* các zone đang tích trong từng loại hình */
  open: TypeId | null; /* loại hình đang mở danh sách zone trong cột menu */
  view: PickedType | null; /* null: trang Tổng quan loại hình */
};

export const NO_PRODUCT: ProductSelection = { multi: false, ids: [], picks: [], open: null, view: null };

const same = (a: PickedType | null, b: PickedType) => a?.zone === b.zone && a.id === b.id;

export const hasPick = (sel: ProductSelection, pick: PickedType) => sel.picks.some((x) => same(x, pick));

export const isView = (sel: ProductSelection, pick: PickedType) => same(sel.view, pick);

export const productOf = (pick: PickedType | null) =>
  PRODUCTS.find((p) => p.items.some((x) => pick && same(x, pick)));

/* Mở trang của một loại hình trong zone. Chế độ Đơn tích theo trang; chế độ Nhiều giữ nguyên các mục đã tích */
export function goToPick(sel: ProductSelection, pick: PickedType): ProductSelection {
  const id = productOf(pick)?.id ?? pick.id;
  if (sel.multi) return { ...sel, open: id, view: pick };
  return { multi: false, ids: [id], picks: [pick], open: id, view: pick };
}

/* Bấm một zone trong nội dung trang: mở trang, chế độ Nhiều thì tích thêm */
export function openPick(sel: ProductSelection, pick: PickedType): ProductSelection {
  const next = goToPick(sel, pick);
  return !sel.multi || hasPick(sel, pick) ? next : { ...next, picks: [...sel.picks, pick] };
}

/* Bấm thẻ loại hình: mở trang ở zone đầu tiên có loại hình đó */
export function openProduct(sel: ProductSelection, p: Product): ProductSelection {
  const next = goToPick(sel, p.items[0]);
  return !sel.multi || sel.ids.includes(p.id) ? next : { ...next, ids: [...sel.ids, p.id] };
}

/* Vừa bỏ tích mục đang xem: về mục tích gần nhất còn lại, hết mục thì ở nguyên trang */
function toLastPicked(sel: ProductSelection): ProductSelection {
  const last = sel.picks.at(-1) ?? PRODUCTS.find((p) => p.id === sel.ids.at(-1))?.items[0];
  return last ? goToPick(sel, last) : sel;
}

export function toggleProduct(sel: ProductSelection, p: Product): ProductSelection {
  if (!sel.multi) return productOf(sel.view) === p ? NO_PRODUCT : goToPick(sel, p.items[0]);
  const ids = sel.ids.filter((x) => x !== p.id);
  if (sel.view) {
    if (sel.ids.includes(p.id) && productOf(sel.view) === p) return toLastPicked({ ...sel, ids });
    return openProduct(sel, p);
  }
  if (sel.ids.includes(p.id)) return { ...sel, ids };
  return { ...sel, ids: [...sel.ids, p.id], open: p.id };
}

export function togglePick(sel: ProductSelection, pick: PickedType): ProductSelection {
  if (!sel.multi) return isView(sel, pick) ? NO_PRODUCT : goToPick(sel, pick);
  const picks = sel.picks.filter((x) => !same(x, pick));
  if (sel.view) {
    if (hasPick(sel, pick) && isView(sel, pick)) return toLastPicked({ ...sel, picks });
    return openPick(sel, pick);
  }
  if (hasPick(sel, pick)) return { ...sel, picks };
  return { ...sel, picks: [...sel.picks, pick] };
}

export function toggleOpen(sel: ProductSelection, id: TypeId): ProductSelection {
  return { ...sel, open: sel.open === id ? null : id };
}

/* Đổi chế độ mà vẫn ở nguyên trang */
export function setMulti(sel: ProductSelection, multi: boolean): ProductSelection {
  if (multi) return { ...sel, multi };
  if (sel.view) return goToPick({ ...sel, multi }, sel.view);
  const ids = sel.ids.slice(-1);
  return { ...sel, multi, ids, picks: ids.length ? [] : sel.picks.slice(-1) };
}

/* Nút Quay lại: trang loại hình → Tổng quan → bỏ tích → null (rời trang) */
export function stepBack(sel: ProductSelection): ProductSelection | null {
  if (sel.view) return sel.multi ? { ...sel, view: null } : NO_PRODUCT;
  if (sel.ids.length || sel.picks.length) return { ...NO_PRODUCT, multi: sel.multi };
  return null;
}
