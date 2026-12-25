import { AdminProducts } from "@/components/admin-products";
import { AdminShell } from "@/components/admin-shell";
import { requireAdminPage } from "@/lib/admin-guard";
import { getCatalog } from "@/lib/catalog";

export default async function AdminProductsPage() {
  await requireAdminPage();
  const products = await getCatalog();
  return (
    <AdminShell>
      <AdminProducts initial={products} />
    </AdminShell>
  );
}
