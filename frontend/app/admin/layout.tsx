import SidebarAdmin from "@/components/layout/SidebarAdmin";
import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="section-shell section-pad grid gap-6 lg:grid-cols-[260px_1fr]">
        <SidebarAdmin />
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
}
