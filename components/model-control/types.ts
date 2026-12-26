export type Lang = "vi" | "en" | "ko";

/* Thông tin mỗi trang nội dung nhận từ khung ngoài */
export type PageProps = {
  lang: Lang;
  onClose: () => void; /* về trang Giới thiệu dự án */
};
