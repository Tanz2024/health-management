import { cn } from "@/lib/utils/cn";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}

export default function Button({ className, variant = "primary", ...props }: ButtonProps) {
  const variants = {
    primary: "primary-button",
    secondary: "secondary-button",
    ghost: "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
  };

  return <button className={cn(variants[variant], className)} {...props} />;
}
