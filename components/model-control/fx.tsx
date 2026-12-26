/* Logo có dải màu chạy (dùng mask SVG) */
export default function Fx({ kind, label }: { kind: "word" | "stack"; label: string }) {
  return (
    <span className={`mc-fx ${kind}`} role="img" aria-label={label}>
      <i />
    </span>
  );
}
