"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Bell,
  CaretDown,
  MagnifyingGlass,
  UserCircle,
} from "@phosphor-icons/react/dist/ssr";

export default function DoctorTopbar() {
  const [doctorName, setDoctorName] = useState("Doctor");
  const [menuOpen, setMenuOpen] = useState(false);
  const [online, setOnline] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const name = window.localStorage.getItem("myhealth_name");
    if (name) {
      const trimmed = name.trim();
      const normalized = trimmed.toLowerCase();
      setDoctorName(normalized.startsWith("dr ") || normalized.startsWith("dr.")
        ? trimmed
        : `Dr. ${trimmed}`);
    }
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    const onDown = (event: MouseEvent) => {
      if (!menuRef.current) return;
      if (menuRef.current.contains(event.target as Node)) return;
      setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6">
        <div className="min-w-0">
          <Link
            href="/doctor/dashboard"
            className="shrink-0 font-serif text-[20px] font-semibold tracking-[-0.02em] text-slate-900"
            aria-label="AmarMa doctor home"
          >
            AmarMa
          </Link>
        </div>

        <nav className="hidden justify-center gap-7 text-sm text-slate-600 md:flex whitespace-nowrap">
          <Link href="/doctor/dashboard" className="hover:text-slate-900">
            Home
          </Link>
          <Link href="/doctor/consults" className="hover:text-slate-900">
            Consultations
          </Link>
          <Link href="/doctor/schedule" className="hover:text-slate-900">
            Schedule
          </Link>
          <Link href="/doctor/patients" className="hover:text-slate-900">
            Patients
          </Link>
        </nav>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
            aria-label="Search"
          >
            <MagnifyingGlass size={16} />
            <span>Search</span>
          </button>

          <button
            type="button"
            className="relative inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500" />
          </button>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label="Account menu"
              aria-expanded={menuOpen}
            >
              <UserCircle size={20} />
              <span>{doctorName}</span>
              <CaretDown size={14} className="text-slate-500" />
            </button>

            {menuOpen ? (
              <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
                <div className="px-4 py-3">
                  <p className="text-xs text-slate-500">Signed in as</p>
                  <p className="truncate text-sm font-semibold text-slate-900">{doctorName}</p>
                </div>
                <div className="h-px bg-slate-200/70" />
                <div className="p-2 text-sm">
                  <Link
                    href="/doctor/profile"
                    className="block rounded-xl px-3 py-2 text-slate-700 hover:bg-slate-50"
                    onClick={() => setMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <Link
                    href="/doctor/earnings"
                    className="block rounded-xl px-3 py-2 text-slate-700 hover:bg-slate-50"
                    onClick={() => setMenuOpen(false)}
                  >
                    Earnings
                  </Link>
                  <Link
                    href="/doctor/settings"
                    className="block rounded-xl px-3 py-2 text-slate-700 hover:bg-slate-50"
                    onClick={() => setMenuOpen(false)}
                  >
                    Settings
                  </Link>
                  <button
                    type="button"
                    className="mt-1 block w-full rounded-xl px-3 py-2 text-left text-slate-700 hover:bg-slate-50"
                    onClick={() => {
                      window.localStorage.removeItem("myhealth_token");
                      window.localStorage.removeItem("myhealth_role");
                      window.localStorage.removeItem("myhealth_name");
                      setMenuOpen(false);
                      window.location.href = "/";
                    }}
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
