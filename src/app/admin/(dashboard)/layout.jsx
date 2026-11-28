import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/adminSession.js";
import AdminSidebar from "@/components/organism/admin/AdminSidebar";
import AdminCanvas from "@/components/organism/admin/shared/AdminCanvas";
import { logout } from "../login/actions";

export default async function AdminLayout({ children }) {
  const session = await getAdminSession();

  // Redirect to login if not authenticated
  if (!session) {
    return redirect("/admin/login");
  }

  return (
    <div className="h-screen w-full overflow-hidden bg-dark-surface text-dark-on-surface flex flex-col md:flex-row">
      <AdminSidebar logoutAction={logout} />

      {/* Main Content Area (Independent Scroll - Sidebar never scrolls) */}
      <AdminCanvas>{children}</AdminCanvas>
    </div>
  );
}
