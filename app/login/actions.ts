"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type LoginState = { error?: string };

// TODO: Thay bằng kiểm tra tài khoản thật (database / API).
const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "123456";

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!username || !password) {
    return { error: "Vui lòng nhập tên đăng nhập và mật khẩu." };
  }

  if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    return { error: "Tên đăng nhập hoặc mật khẩu không đúng." };
  }

  const cookieStore = await cookies();
  cookieStore.set("session", username, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 giờ
  });

  redirect("/");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  redirect("/login");
}
