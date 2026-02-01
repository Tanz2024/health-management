"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { endpoints } from "@/lib/api/endpoints";
import { CaretDown, MagnifyingGlass, UserCircle, X } from "@phosphor-icons/react/dist/ssr";

const navLinks = [
  { href: "/doctors", label: "Doctors" },
  { href: "/clinics", label: "Clinics" },
  { href: "/symptoms", label: "Symptoms" },
  { href: "/help-center", label: "Help" }
];

export default function Navbar() {
  const [name, setName] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [doctors, setDoctors] = useState<Array<{ id: string; name: string; specialty: string }>>([]);
  const [clinics, setClinics] = useState<Array<{ id: string; name: string; area: string }>>([]);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

  useEffect(() => {
    const storedName = window.localStorage.getItem("myhealth_name");
    if (storedName) {
      setName(storedName.split(" ")[0]);
    }
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 0) {
        setShowHeader(true);
        lastScrollY = 0;
        return;
      }
      if (currentScrollY > lastScrollY + 4) {
        setShowHeader(true);
      } else if (currentScrollY < lastScrollY - 4) {
        setShowHeader(false);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setShowHeader(true);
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
        fetch(`${API_BASE}${endpoints.doctors}`),
        fetch(`${API_BASE}${endpoints.clinics}`)
      ]);
      const doctorData = (await doctorRes.json()) as Array<{
        id: string;
        specialty: string;
        user: { name: string };
      }>;
      const clinicData = (await clinicRes.json()) as Array<{ id: string; name: string; area: string }>;
      setDoctors(doctorData.map((doctor) => ({ id: doctor.id, name: doctor.user.name, specialty: doctor.specialty })));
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
    const doctorMatch = doctors.find((doctor) =>
      doctor.name.toLowerCase().includes(normalized) || doctor.specialty.toLowerCase().includes(normalized)
    );
    if (doctorMatch) {
      setSearchOpen(false);
      router.push(`/doctors/${doctorMatch.id}`);
      return;
    }
    const clinicMatch = clinics.find((clinic) => clinic.name.toLowerCase().includes(normalized));
    if (clinicMatch) {
      setSearchOpen(false);
      router.push(`/clinics/${clinicMatch.id}`);
      return;
    }
    if (["symptom", "symptoms", "fever", "cough", "pain"].some((term) => normalized.includes(term))) {
      setSearchOpen(false);
      router.push(`/symptoms`);
      return;
    }
    setSearchOpen(false);
    router.push(`/doctors?search=${encodeURIComponent(text)}`);
  };

  return (

    <header
      className={`sticky top-0 z-40 border-b border-slate-100 bg-white/80 backdrop-blur transition-all duration-500 ease-out ${
        showHeader ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="section-shell flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="text-lg font-semibold text-heading">
          AmrMa
        </Link>
        <nav className="hidden flex-1 items-center justify-center gap-6 text-sm text-slate-600 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-heading">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex w-full items-center gap-3 md:w-auto">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600"
            onClick={() => {
              setSearchOpen(true);
              void ensureSearchData();
            }}
          >
            Search
            <MagnifyingGlass size={16} />
          </button>
          {name ? (
            <div className="relative">
              <button
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600"
                onClick={() => setMenuOpen((prev) => !prev)}
                type="button"
              >
                <UserCircle size={18} />
                {name}
                <CaretDown size={14} />
              </button>
              {menuOpen ? (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-slate-200 bg-white p-2 text-sm shadow-soft">
                  {[
                    { label: "Dashboard", href: "/patient/dashboard" },
                    { label: "Appointments", href: "/patient/appointments" },
                    { label: "Reports", href: "/patient/reports" },
                    { label: "Messages", href: "/patient/messages" },
                    { label: "Settings", href: "/patient/settings" }
                  ].map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block rounded-xl px-3 py-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <button
                    className="mt-1 block w-full rounded-xl px-3 py-2 text-left text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    type="button"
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
              ) : null}
            </div>
          ) : (
            <>
              <Link href="/login" className="secondary-button">
                Log in
              </Link>
            </>
          )}
        </div>
      </div>
      {searchOpen ? (
        <div className="fixed inset-x-0 bottom-0 top-[72px] z-[60] bg-[#f7f2ec]">
          <div className="section-shell py-10">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <div className="flex items-center gap-6">
                <span className="uppercase tracking-[0.2em] text-xs text-slate-400">Menu</span>
                <Link href="/doctors" className="hover:text-slate-900">Find a Doctor</Link>
              </div>
              <Link href="/" className="text-2xl font-semibold text-heading">AmrMa</Link>
              <div className="flex items-center gap-6">
                <Link href="/help-center" className="hover:text-slate-900">Support</Link>
                <button
                  type="button"
                  className="inline-flex items-center gap-2"
                  onClick={() => setSearchOpen(false)}
                >
                  Search <MagnifyingGlass size={14} />
                </button>
              </div>
            </div>

            <div className="mt-16 flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="border-l-2 border-slate-300 pl-4">
                  <p className="text-4xl font-light text-slate-500 sm:text-5xl">Search for</p>
                </div>
                <input
                  ref={inputRef}
                  className="mt-6 w-full border-b border-slate-300 bg-transparent py-4 text-2xl text-slate-700 outline-none"
                  placeholder="Doctors, clinics, symptoms..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      void handleSearch();
                    }
                    if (event.key === "Escape") {
                      setSearchOpen(false);
                    }
                  }}
                />
                <div className="mt-10 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                  <span className="uppercase tracking-[0.2em] text-xs text-slate-400">Top searches</span>
                  {topSearches.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="text-slate-600 hover:text-slate-900"
                      onClick={() => void handleSearch(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                {loading ? <p className="mt-6 text-sm text-slate-500">Loading matches...</p> : null}
              </div>
              <button
                type="button"
                className="rounded-full border border-slate-300 p-3 text-slate-600 hover:bg-slate-100"
                onClick={() => setSearchOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
