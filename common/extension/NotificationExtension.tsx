"use client";

import { useEffect } from "react";
import "./notification.css";

type NotificationExtensionProps = {
  id: number; /* đổi số này để hiện lại thông báo và tính giờ lại từ đầu */
  message: string | null; /* null: không hiện thông báo */
  duration?: number; /* số mili giây trước khi tự ẩn */
  className?: string; /* vị trí đặt thông báo trong trang */
  onClose: () => void;
};

/* Thông báo dạng viên thuốc: chấm sáng và một dòng chữ, tự ẩn sau vài giây */
export default function NotificationExtension({
  id,
  message,
  duration = 4000,
  className = "",
  onClose,
}: NotificationExtensionProps) {
  const open = message !== null;

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [id, open, duration, onClose]);

  return (
    <div role="status" className={`notification ${className}`}>
      {open && (
        <p key={id}>
          <i aria-hidden />
          <span>{message}</span>
        </p>
      )}
    </div>
  );
}
