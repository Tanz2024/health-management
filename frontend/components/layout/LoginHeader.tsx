import Link from "next/link";
import { MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";

export default function LoginHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6">
        <div className="min-w-0">
          <Link
            href="/"
            className="shrink-0 font-serif text-[20px] font-semibold tracking-[-0.02em] text-slate-900"
            aria-label="AmarMa home"
          >
            AmarMa
          </Link>
        </div>

        <nav className="hidden justify-center gap-7 text-sm text-slate-600 md:flex whitespace-nowrap">
          <Link href="/doctors" className="hover:text-slate-900">
            Doctors
          </Link>
          <Link href="/clinics" className="hover:text-slate-900">
            Clinics
          </Link>
          <Link href="/symptoms" className="hover:text-slate-900">
            Symptoms
          </Link>
          <Link href="/help-center" className="hover:text-slate-900">
            Help
          </Link>
        </nav>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm hover:bg-slate-50"
            aria-label="Search"
          >
            <span>Search</span>
            <MagnifyingGlass size={16} />
          </button>
          <Link href="/login" className="primary-button">
            Log in
          </Link>
        </div>
      </div>
    </header>
  );
}
