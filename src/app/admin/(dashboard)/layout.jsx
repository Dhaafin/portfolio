import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/adminSession.js";
import AdminSidebar from "@/components/organism/admin/AdminSidebar";
import { logout } from "../login/actions";

export default async function AdminLayout({ children }) {
  const session = await getAdminSession();

  // Redirect to login if not authenticated
  if (!session) {
    return redirect("/admin/login");
  }

  return (
    <div className="h-screen w-full overflow-hidden bg-[#07090E] text-foreground flex flex-col md:flex-row">
      <AdminSidebar logoutAction={logout} />

      {/* Main Content Area (Independent Scroll - Sidebar never scrolls) */}
      <main data-lenis-prevent className="flex-1 min-h-0 md:h-screen overflow-y-auto p-6 sm:p-10 md:p-12">
        <div className="max-w-5xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
