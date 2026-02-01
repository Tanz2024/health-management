"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MagnifyingGlass, UserCircle } from "@phosphor-icons/react/dist/ssr";

export default function PatientHeader() {
  const [patientName, setPatientName] = useState("Patient");

  useEffect(() => {
    const name = window.localStorage.getItem("myhealth_name");
    if (name) {
      setPatientName(name);
    }
  }, []);

  return (
    <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">AmrDesh</p>
        <h1 className="mt-2 text-2xl font-semibold text-heading">Welcome back, {patientName}</h1>
        <p className="mt-1 text-sm text-muted">Explore verified specialists and manage your care.</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/doctors" className="primary-button">
          <span className="flex items-center gap-2">
            <MagnifyingGlass size={16} />
            Explore doctors
          </span>
        </Link>
        <Link href="/patient/settings" className="secondary-button">
          <span className="flex items-center gap-2">
            <UserCircle size={16} />
            Profile
          </span>
        </Link>
      </div>
    </div>
  );
}
