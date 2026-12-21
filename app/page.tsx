import Header from "@/components/header";
import Welcome from "@/components/home";

export default function Home() {
  return (
    <>
      <Header />
      <div className="flex flex-1 items-center justify-center bg-white p-0 sm:p-4 lg:p-6">
        <Welcome />
      </div>
    </>
  );
}
