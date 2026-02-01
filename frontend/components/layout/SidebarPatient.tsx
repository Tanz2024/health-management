"use client";

import Link from "next/link";
import {
  CalendarBlank,
  ChatDots,
  ClipboardText,
  Gear,
  House,
  Pill,
  UsersThree,
  Heart
} from "@phosphor-icons/react/dist/ssr";

const links = [
  { label: "Dashboard", href: "/patient/dashboard", icon: House },
  { label: "Appointments", href: "/patient/appointments", icon: CalendarBlank },
  { label: "Reports", href: "/patient/reports", icon: ClipboardText },
  { label: "Messages", href: "/patient/messages", icon: ChatDots },
  { label: "Prescriptions", href: "/patient/prescriptions", icon: Pill },
  { label: "Family", href: "/patient/family", icon: UsersThree },
  { label: "Saved doctors", href: "/patient/saved", icon: Heart },
  { label: "Settings", href: "/patient/settings", icon: Gear }
];

export default function SidebarPatient() {
  return (
    <aside className="card sticky top-20 h-fit p-4">
      <nav className="flex flex-col gap-1 text-slate-600">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            aria-label={link.label}
            title={link.label}
            className="group inline-flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <link.icon size={18} />
            <span className="font-semibold text-slate-700 group-hover:text-slate-900">
              {link.label}
            </span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
