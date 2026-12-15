import LogoutButton from "@/components/auth/logout-button";

export default function Welcome() {
  return (
    <section className="flex w-full max-w-xl flex-col items-center gap-4 text-center sm:gap-6">
      <h1 className="text-2xl font-semibold text-balance text-emerald-800 sm:text-3xl lg:text-4xl">
        Chào mừng đến MHV Forest Onsen
      </h1>
      <p className="text-base text-zinc-600 sm:text-lg">Bạn đã đăng nhập thành công.</p>
      <div className="mt-2 w-full sm:w-auto">
        <LogoutButton />
      </div>
    </section>
  );
}
