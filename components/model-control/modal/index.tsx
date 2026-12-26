"use client";

import { useEffect, useId, useRef, type FormEvent } from "react";
import type { Lang } from "../types";
import "./modal.css";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  lang: Lang;
};

const T: Record<Lang, Record<"title" | "desc" | "email" | "password" | "cancel" | "login" | "close", string>> = {
  vi: {
    title: "Tài khoản quản trị nội dung & điều khiển",
    desc: "Đăng nhập để quản lý và điều khiển hệ thống: thêm/xóa ảnh, chỉnh sửa tên, mô tả, thông số, đồng thời tùy chỉnh và điều khiển các chế độ hoạt động của đèn. Cho phép quản lý nội dung hiển thị và các chức năng điều khiển đèn trực tiếp.",
    email: "Email",
    password: "Mật khẩu",
    cancel: "Huỷ",
    login: "Đăng nhập",
    close: "Đóng",
  },
  en: {
    title: "Content & control admin account",
    desc: "Sign in to manage and control the system: add or remove images, edit names, descriptions and figures, and customise and control the lighting modes. Gives direct access to displayed content and lighting controls.",
    email: "Email",
    password: "Password",
    cancel: "Cancel",
    login: "Sign in",
    close: "Close",
  },
  ko: {
    title: "콘텐츠 및 제어 관리자 계정",
    desc: "로그인하여 시스템을 관리하고 제어하세요. 이미지 추가·삭제, 이름·설명·수치 수정은 물론 조명 작동 모드를 설정하고 제어할 수 있습니다. 표시 콘텐츠와 조명 제어 기능을 직접 관리할 수 있습니다.",
    email: "이메일",
    password: "비밀번호",
    cancel: "취소",
    login: "로그인",
    close: "닫기",
  },
};

/* Modal đăng nhập quản trị: đóng bằng nút X, nút Huỷ, phím Esc hoặc nhấn ra ngoài */
export default function Modal({ open, onClose, lang }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const id = useId();
  const t = T[lang];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    /* TODO: gọi API đăng nhập khi có backend */
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-desc`}
      onClose={() => {
        formRef.current?.reset(); /* không giữ lại mật khẩu đã gõ */
        onClose();
      }}
      /* Dùng mousedown để kéo chọn chữ trong ô nhập rồi thả ra ngoài không làm đóng modal */
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form ref={formRef} className="modal-box" onSubmit={handleSubmit}>
        <h2 id={`${id}-title`}>{t.title}</h2>
        <p id={`${id}-desc`}>{t.desc}</p>

        <label htmlFor={`${id}-email`}>{t.email}</label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          placeholder="admin@email.com"
          autoComplete="username"
          required
        />

        <label htmlFor={`${id}-password`}>{t.password}</label>
        <input
          id={`${id}-password`}
          name="password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          required
        />

        <div className="modal-actions">
          <button type="button" className="modal-cancel" onClick={onClose}>
            {t.cancel}
          </button>
          <button type="submit" className="modal-login">
            {t.login}
          </button>
        </div>

        {/* Đặt cuối form để khi mở modal con trỏ vẫn vào ô Email */}
        <button type="button" className="modal-x" onClick={onClose} aria-label={t.close} title={t.close}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </form>
    </dialog>
  );
}
