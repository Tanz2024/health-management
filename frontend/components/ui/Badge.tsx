import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

export default function Badge({ className, children }: { className?: string; children: ReactNode }) {
  return <span className={cn("badge", className)}>{children}</span>;
}
