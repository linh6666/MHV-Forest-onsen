import type { Metadata } from "next";
import LoginCard from "@/components/auth/login-card";

export const metadata: Metadata = {
  title: "Đăng nhập | MHV Forest Onsen",
};

export default function LoginPage() {
  return (
    <div className="flex flex-1 bg-white sm:items-center sm:justify-center sm:bg-gradient-to-br sm:from-emerald-50 sm:to-stone-100 sm:px-6 sm:py-10">
      <LoginCard />
    </div>
  );
}
