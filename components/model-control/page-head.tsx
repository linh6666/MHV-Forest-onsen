type PageHeadProps = { num: number; title: string; back: string; onBack: () => void };

/* Phần đầu trang đơn giản trong thanh công cụ: nút Quay lại, số trang và tên trang */
export default function PageHead({ num, title, back, onBack }: PageHeadProps) {
  return (
    <div className="zones-head">
      <button type="button" onClick={onBack}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M15 5l-7 7 7 7" />
        </svg>
        {back}
      </button>
      <i>{String(num).padStart(2, "0")}</i>
      <h1>{title}</h1>
    </div>
  );
}
