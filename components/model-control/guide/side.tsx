import { introText } from "../introduce";
import type { Lang } from "../types";

/* Cột menu của trang Hướng dẫn: giới thiệu ngắn về dự án */
export default function GuideSide({ lang }: { lang: Lang }) {
  return (
    <div className="mc-sub">
      <h5>FO;RES Starlake</h5>
      <p className="mc-hint">{introText(lang)}</p>
    </div>
  );
}
