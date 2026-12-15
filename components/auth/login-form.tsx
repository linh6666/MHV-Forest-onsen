"use client";

import { useActionState } from "react";
import { Input, Button, Alert } from "@/components/login";
import { login, type LoginState } from "@/app/login/actions";

const initialState: LoginState = {};

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <Input label="Tên đăng nhập" name="username" type="text" autoComplete="username" required />
      <Input label="Mật khẩu" name="password" type="password" autoComplete="current-password" required />

      {state.error && <Alert>{state.error}</Alert>}

      <Button type="submit" disabled={pending} className="mt-2">
        {pending ? "Đang đăng nhập..." : "Đăng nhập"}
      </Button>
    </form>
  );
}
