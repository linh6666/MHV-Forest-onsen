import { useState } from "react";
import type { Lang, PageProps } from "../types";
import "./guide.css";

/* Đường dẫn file PDF sổ tay, ví dụ "/docs/so-tay-van-hanh.pdf" (đặt file trong thư mục public).
   Để trống thì bấm nút sẽ báo tài liệu đang được cập nhật */
const MANUAL_URL = "";

type Text = {
  kicker: string;
  title: string;
  manual: string;
  manualSub: string;
  open: string;
  wait: string;
  quick: string;
  steps: { title: string; text: string }[];
};

const T: Record<Lang, Text> = {
  vi: {
    kicker: "Hướng dẫn sử dụng",
    title: "Vận hành sa bàn",
    manual: "Sổ tay vận hành & bảo trì sa bàn",
    manualSub: "Architectural Model Operation and Maintenance Manual · PDF do MHV cung cấp",
    open: "Mở tài liệu",
    wait: "Tài liệu đang được cập nhật.",
    quick: "Hướng dẫn nhanh",
    steps: [
      {
        title: "Chọn mục",
        text: "Chạm vào danh mục bên phải: Phân khu, Loại hình, Tiện ích… Mục được chọn sáng trên sa bàn và được tô màu trên mặt bằng.",
      },
      { title: "Đơn / Nhiều", text: "Đơn: chỉ sáng 1 mục đang chọn. Nhiều: chạm để bật/tắt nhiều mục cùng lúc." },
      {
        title: "Hiệu ứng & chế độ",
        text: "5 hiệu ứng trong mục Hiệu ứng ánh sáng; 3 chế độ Sáng · Chiều · Tối trong mục Chế độ chiếu sáng.",
      },
      { title: "ON / OFF / Thoát", text: "ON/OFF bật tắt toàn bộ đèn. Thoát đưa về màn hình chính với hiệu ứng mặc định." },
    ],
  },
  en: {
    kicker: "User guide",
    title: "Operating the model",
    manual: "Model operation & maintenance manual",
    manualSub: "Architectural Model Operation and Maintenance Manual · PDF provided by MHV",
    open: "Open document",
    wait: "The document is coming soon.",
    quick: "Quick guide",
    steps: [
      {
        title: "Select an item",
        text: "Tap the menu on the right: Zones, Product types, Amenities… The selected item lights up on the model and is coloured on the site plan.",
      },
      { title: "Single / Multi", text: "Single: only the selected item is lit. Multi: tap to turn several items on or off together." },
      {
        title: "Effects & modes",
        text: "5 effects under Light effects; 3 modes, Day · Dusk · Night, under Lighting modes.",
      },
      { title: "ON / OFF / Exit", text: "ON/OFF switches all lights. Exit returns to the home screen with the default effect." },
    ],
  },
  ko: {
    kicker: "사용 안내",
    title: "모형 작동 방법",
    manual: "모형 운영 및 유지보수 설명서",
    manualSub: "Architectural Model Operation and Maintenance Manual · MHV 제공 PDF",
    open: "문서 열기",
    wait: "문서를 준비 중입니다.",
    quick: "빠른 안내",
    steps: [
      {
        title: "항목 선택",
        text: "오른쪽 메뉴에서 구역, 상품 유형, 편의시설 등을 누르세요. 선택한 항목이 모형에서 켜지고 배치도에 색으로 표시됩니다.",
      },
      { title: "단일 / 다중", text: "단일: 선택한 항목 하나만 켜집니다. 다중: 여러 항목을 동시에 켜고 끌 수 있습니다." },
      { title: "연출 및 모드", text: "조명 연출 메뉴에 5가지 효과, 조명 모드 메뉴에 주간 · 해질녘 · 야간 3가지 모드가 있습니다." },
      { title: "ON / OFF / 나가기", text: "ON/OFF로 전체 조명을 켜고 끕니다. 나가기를 누르면 기본 효과와 함께 메인 화면으로 돌아갑니다." },
    ],
  },
};

/* 07 — Hướng dẫn sử dụng: sổ tay PDF và 4 bước hướng dẫn nhanh */
export default function Guide({ lang }: PageProps) {
  const [waiting, setWaiting] = useState(false);
  const t = T[lang];

  return (
    <section className="guide">
      <small>{t.kicker}</small>
      <h2>{t.title}</h2>

      <div className="guide-doc">
        <svg viewBox="0 0 24 30" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M1 1h14l8 8v20H1zM15 1v8h8M6 15h12M6 20h12M6 25h7" />
        </svg>
        <div>
          <h3>{t.manual}</h3>
          <p>{t.manualSub}</p>
        </div>
        {MANUAL_URL ? (
          <a className="guide-open" href={MANUAL_URL} target="_blank" rel="noopener noreferrer">
            {t.open}
          </a>
        ) : (
          <>
            <span role="status">{waiting && t.wait}</span>
            <button type="button" className="guide-open" onClick={() => setWaiting(true)}>
              {t.open}
            </button>
          </>
        )}
      </div>

      <small>{t.quick}</small>
      <ol>
        {t.steps.map((s, i) => (
          <li key={s.title}>
            <i>{String(i + 1).padStart(2, "0")}</i>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
