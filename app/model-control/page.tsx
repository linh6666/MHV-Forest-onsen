import type { Metadata } from "next";
import ModelControl from "@/components/model-control";

export const metadata: Metadata = {
  title: "Model Control · MHV Forest Onsen",
};

/* Trang điều khiển mô hình: toàn màn hình (ảnh phối cảnh + cột menu) */
export default function ModelControlPage() {
  return <ModelControl />;
}
