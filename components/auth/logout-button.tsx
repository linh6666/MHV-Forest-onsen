import { Button } from "@/components/login";
import { logout } from "@/app/login/actions";

export default function LogoutButton() {
  return (
    <form action={logout} className="w-full sm:w-auto">
      <Button type="submit" variant="outline" className="w-full sm:w-auto">
        Đăng xuất
      </Button>
    </form>
  );
}
