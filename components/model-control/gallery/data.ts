import type { Lang } from "../types";

export type GalleryView = "photos" | "video";

/* tile: ảnh trong lưới; full: ảnh nét hơn dùng khi xem lớn (nếu có) */
export type Photo = { name: string; tile: string; full?: string };

const photo = (name: string, file: string, full?: string): Photo => ({ name, tile: `/img/gallery/${file}.jpg`, full });

/* Tên ảnh giữ nguyên tiếng Anh ở mọi ngôn ngữ như thiết kế; thứ tự là thứ tự trong lưới */
export const PHOTOS: Photo[] = [
  photo("Royal Banquet", "royal-banquet"),
  photo("Thang Long Bridge", "thang-long-bridge"),
  photo("Royal Promenade", "royal-promenade"),
  photo("Royal Secret Garden", "royal-secret-garden"),
  photo("King’s Road", "kings-road"),
  photo("Queen’s Road", "queens-road"),
  photo("Landmark Zone 1", "landmark-zone-1"),
  photo("Landmark Zone 2", "landmark-zone-2"),
  photo("Royal Avenue", "royal-avenue", "/img/zones/shophouse-front.jpg"),
  photo("Shophouse", "shophouse"),
  photo("Townhouse", "townhouse"),
  photo("Semi-detached Villa", "semi-detached-villa"),
  photo("Detached Villa", "detached-villa"),
  photo("High-rise Apartment", "high-rise-apartment"),
  photo("Island Villa", "island-villa"),
  photo("Clubhouse", "clubhouse"),
];

/* Ảnh toàn cảnh dự án: ảnh cuối khi xem lớn */
export const OVERVIEW = "/img/Introduce.jpg";
export const PHOTO_COUNT = PHOTOS.length + 1;

/* Ảnh bìa và thời lượng của video đang dùng ở trang phim (film/index.tsx); đổi video thì đổi cả hai */
export const VIDEO_COVER = "/img/gallery/video-cover.jpg";
export const VIDEO_TIME = "04:16";

export const GALLERY_T: Record<Lang, Record<"title" | "photos" | "video" | "overview", string>> = {
  vi: { title: "Thư viện", photos: "Hình ảnh dự án", video: "Video giới thiệu", overview: "Toàn cảnh dự án" },
  en: { title: "Gallery", photos: "Project images", video: "Introduction video", overview: "Project overview" },
  ko: { title: "갤러리", photos: "프로젝트 이미지", video: "소개 영상", overview: "프로젝트 전경" },
};
