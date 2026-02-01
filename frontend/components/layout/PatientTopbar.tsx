"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { endpoints } from "@/lib/api/endpoints";
import {
  Bell,
  Question,
  UserCircle,
  CaretDown,
  MagnifyingGlass,
  X,
} from "@phosphor-icons/react/dist/ssr";

type Doctor = { id: string; name: string; specialty: string };
type Clinic = { id: string; name: string; area: string };

export default function PatientTopbar() {
  const [patientName, setPatientName] = useState("Patient");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [clinics, setClinics] = useState<Clinic[]>([]);

  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

  useEffect(() => {
    const name = window.localStorage.getItem("myhealth_name");
    if (name) setPatientName(name.trim());
  }, []);

  // Close dropdown + overlay on outside click / Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    const onDown = (e: MouseEvent) => {
      if (!menuRef.current) return;
      if (menuRef.current.contains(e.target as Node)) return;
      setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(t);
    }
  }, [searchOpen]);

  const topSearches = useMemo(
    () => ["Cardiologist", "Dermatology", "Labaid Hospital", "Telemedicine"],
    []
  );

  const ensureSearchData = async () => {
    if (doctors.length > 0 || clinics.length > 0) return;
    setLoading(true);
    try {
      const [doctorRes, clinicRes] = await Promise.all([
        fetch(`${API_BASE}${endpoints.doctors}`, { cache: "no-store" }),
        fetch(`${API_BASE}${endpoints.clinics}`, { cache: "no-store" }),
      ]);

      const doctorData = (await doctorRes.json()) as Array<{
        id: string;
        specialty: string;
        user: { name: string };
      }>;
      const clinicData = (await clinicRes.json()) as Array<{
        id: string;
        name: string;
        area: string;
      }>;

      setDoctors(
        doctorData.map((d) => ({
          id: d.id,
          name: d.user.name,
          specialty: d.specialty,
        }))
      );
      setClinics(clinicData);
    } catch {
      setDoctors([]);
      setClinics([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (value?: string) => {
    const text = (value ?? query).trim();
    if (!text) return;

    await ensureSearchData();
    const normalized = text.toLowerCase();

    const doctorMatch = doctors.find(
      (d) =>
        d.name.toLowerCase().includes(normalized) ||
        d.specialty.toLowerCase().includes(normalized)
    );
    if (doctorMatch) {
      setSearchOpen(false);
      router.push(`/doctors/${doctorMatch.id}`);
      return;
    }

    const clinicMatch = clinics.find((c) =>
      c.name.toLowerCase().includes(normalized)
    );
    if (clinicMatch) {
      setSearchOpen(false);
      router.push(`/clinics/${clinicMatch.id}`);
      return;
    }

    if (
      ["symptom", "symptoms", "fever", "cough", "pain"].some((t) =>
        normalized.includes(t)
      )
    ) {
      setSearchOpen(false);
      router.push(`/symptoms`);
      return;
    }

    setSearchOpen(false);
    router.push(`/doctors?search=${encodeURIComponent(text)}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      {/* 3-column header so nav stays centered regardless of screen width */}
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6">
        {/* Left: Brand (NO TM) */}
        <div className="min-w-0">
          <Link
            href="/"
            className="shrink-0 font-serif text-[20px] font-semibold tracking-[-0.02em] text-slate-900"
            aria-label="AmarMa home"
          >
            AmarMa
          </Link>
        </div>

        {/* Center: Primary nav (NO Home) */}
        <nav className="hidden justify-center gap-7 text-sm text-slate-600 md:flex whitespace-nowrap">
          <Link href="/" className="hover:text-slate-900">
            Home
          </Link>
          <Link href="/doctors" className="hover:text-slate-900">
            Doctors
          </Link>
          <Link href="/clinics" className="hover:text-slate-900">
            Clinics
          </Link>
          <Link href="/symptoms" className="hover:text-slate-900">
            Symptoms
          </Link>
        </nav>

        {/* Right: actions (no outer borders) */}
        <div className="flex items-center justify-end gap-2">
          {/* Search */}
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
            onClick={() => {
              setSearchOpen(true);
              void ensureSearchData();
            }}
            aria-label="Search"
          >
            <MagnifyingGlass size={16} />
            <span>Search</span>
          </button>

          {/* Help */}
          <Link
            href="/help-center"
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Help"
          >
            <Question size={18} />
            <span>Help</span>
          </Link>

          {/* Notifications */}
          <button
            type="button"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-100 text-slate-700"
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500" />
          </button>

          {/* Profile dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
              onClick={() => setMenuOpen((p) => !p)}
              aria-label="Account menu"
              aria-expanded={menuOpen}
            >
              <UserCircle size={20} />
              <span>{patientName}</span>
              <CaretDown size={14} className="text-slate-500" />
            </button>

            {menuOpen ? (
              <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
                <div className="px-4 py-3">
                  <p className="text-xs text-slate-500">Signed in as</p>
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {patientName}
                  </p>
                </div>
                <div className="h-px bg-slate-200/70" />
                <div className="p-2 text-sm">
                  <Link
                    href="/patient/settings"
                    className="block rounded-xl px-3 py-2 text-slate-700 hover:bg-slate-50"
                    onClick={() => setMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <Link
                    href="/patient/settings"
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
                    Logout
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Mobile: keep nav accessible via simple row (optional) */}
      <div className="border-t border-slate-200/60 md:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-6 px-4 py-2 text-sm text-slate-600">
          <Link href="/doctors" className="hover:text-slate-900">
            Doctors
          </Link>
          <Link href="/clinics" className="hover:text-slate-900">
            Clinics
          </Link>
          <Link href="/symptoms" className="hover:text-slate-900">
            Symptoms
          </Link>
        </div>
      </div>

      {/* Search overlay */}
      {searchOpen ? (
        <div
          className="fixed inset-0 z-50 bg-white/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="text-3xl font-semibold tracking-[-0.03em] text-slate-900 sm:text-5xl">
                    Search
                  </p>

                  <div className="mt-6 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-3">
                      <MagnifyingGlass size={18} className="text-slate-500" />
                      <input
                        ref={inputRef}
                        className="w-full bg-transparent text-lg text-slate-800 outline-none placeholder:text-slate-400 sm:text-xl"
                        placeholder="Doctors, clinics, symptoms..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            void handleSearch();
                          }
                          if (e.key === "Escape") {
                            setSearchOpen(false);
                          }
                        }}
                      />
                      {query ? (
                        <button
                          type="button"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-50"
                          onClick={() => setQuery("")}
                          aria-label="Clear search"
                        >
                          <X size={16} />
                        </button>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                    <span className="mr-1 text-xs uppercase tracking-[0.22em] text-slate-400">
                      Top searches
                    </span>
                    {topSearches.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className="rounded-full border border-slate-200 bg-white px-4 py-2 hover:bg-slate-50"
                        onClick={() => void handleSearch(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>

                  {loading ? (
                    <p className="mt-5 text-sm text-slate-500">
                      Loading matches...
                    </p>
                  ) : null}
                </div>

                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/70 text-slate-700"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
