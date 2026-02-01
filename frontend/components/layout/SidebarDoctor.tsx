"use client";

import Link from "next/link";
import {
  CalendarBlank,
  ChatDots,
  ClipboardText,
  House,
  Pill,
  UsersThree,
  Stethoscope,
  Gear,
  Trophy,
  Star,
  ChartLine,
  Lifebuoy
} from "@phosphor-icons/react/dist/ssr";

const links = [
  { label: "Dashboard", href: "/doctor/dashboard", icon: House },
  { label: "Schedule", href: "/doctor/schedule", icon: CalendarBlank },
  { label: "Consultations", href: "/doctor/consults", icon: Stethoscope },
  { label: "Patients", href: "/doctor/profile", icon: UsersThree },
  { label: "Reports", href: "/doctor/profile", icon: ClipboardText },
  { label: "Prescriptions", href: "/doctor/profile", icon: Pill },
  { label: "Achievements", href: "/doctor/profile", icon: Trophy },
  { label: "Reviews", href: "/doctor/profile", icon: Star },
  { label: "Rankings", href: "/doctor/profile", icon: ChartLine },
  { label: "Help Center", href: "/help-center", icon: Lifebuoy },
  { label: "Messages", href: "/doctor/profile", icon: ChatDots },
  { label: "Settings", href: "/doctor/settings", icon: Gear }
];

export default function SidebarDoctor() {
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
