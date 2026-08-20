import type { Metadata } from "next";
import { AdminNav } from "@/components/admin/admin-nav";
import { Logo } from "@/components/ui/logo";

export const metadata: Metadata = {
  title: "Admin",
  description: "Neutral State admin dashboard — products, orders, customers and analytics.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 border-r border-border bg-[#08080a] lg:block">
        <div className="border-b border-border p-5">
          <Logo size="sm" />
        </div>
        <AdminNav />
      </aside>

      <div className="flex-1 lg:pl-60">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/85 px-6 backdrop-blur-xl lg:hidden">
          <Logo size="sm" />
        </header>
        <main className="p-6 lg:p-10">{children}</main>
      </div>
    </div>
  );
}