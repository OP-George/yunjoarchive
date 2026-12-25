import { redirect } from "next/navigation";
import { isAdminRequest } from "@/lib/admin-auth";

export async function requireAdminPage() {
  if (!(await isAdminRequest())) {
    redirect("/admin/login");
  }
}
