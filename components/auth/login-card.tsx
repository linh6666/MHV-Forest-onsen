import LoginForm from "./login-form";

export default function LoginCard() {
  return (
    <main className="flex w-full flex-col justify-center px-6 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:max-w-md sm:rounded-2xl sm:bg-white sm:p-10 sm:shadow-lg">
      <div className="mb-8 text-center sm:mb-10">
        <h1 className="text-2xl font-semibold text-emerald-800 sm:text-3xl">MHV Forest Onsen</h1>
        <p className="mt-2 text-sm text-zinc-500 sm:text-base">Đăng nhập để tiếp tục</p>
      </div>
      <LoginForm />
    </main>
  );
}
