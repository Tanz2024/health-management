"use client";

import SidebarDoctor from "@/components/layout/SidebarDoctor";
import DoctorTopbar from "@/components/layout/DoctorTopbar";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DoctorLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const storedRole = window.localStorage.getItem("myhealth_role")?.trim().toUpperCase();
    if (!storedRole) {
      router.replace("/login");
      return;
    }
    if (storedRole === "PATIENT") {
      router.replace("/patient/dashboard");
      return;
    }
    if (storedRole === "ADMIN") {
      router.replace("/admin");
      return;
    }
    setAllowed(true);
  }, [router]);

  if (!allowed) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <DoctorTopbar />
      <div className="section-shell pb-16 pt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
        <SidebarDoctor />
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
}
