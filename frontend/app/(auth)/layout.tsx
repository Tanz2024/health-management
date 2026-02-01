"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoginHeader from "@/components/layout/LoginHeader";

export default function AuthLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/login";

  if (isLogin) {
    return (
      <div className="min-h-screen">
        <LoginHeader />
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="section-shell section-pad relative z-10">
          <div className="mx-auto max-w-lg">
            {children}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
