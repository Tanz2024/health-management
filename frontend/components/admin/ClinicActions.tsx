"use client";

import { useState } from "react";
import Link from "next/link";
import { endpoints } from "@/lib/api/endpoints";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export default function ClinicActions({
  clinicId,
  verified,
  onUpdated
}: {
  clinicId: string;
  verified: boolean;
  onUpdated: () => void;
}) {
  const [working, setWorking] = useState(false);
  const token = typeof window !== "undefined" ? window.localStorage.getItem("myhealth_token") : null;

  const callApi = async (path: string, options: RequestInit) => {
    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    });
    if (!response.ok) {
      throw new Error("Action failed");
    }
  };

  const handleVerify = async () => {
    try {
      setWorking(true);
      await callApi(endpoints.adminClinicVerify(clinicId), {
        method: "PATCH",
        body: JSON.stringify({ verified: !verified })
      });
      onUpdated();
    } finally {
      setWorking(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this clinic?")) return;
    try {
      setWorking(true);
      await callApi(endpoints.adminClinic(clinicId), { method: "DELETE" });
      onUpdated();
    } finally {
      setWorking(false);
    }
  };

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <button className="secondary-button text-xs" onClick={handleVerify} disabled={working || !token}>
        {verified ? "Unverify" : "Verify"}
      </button>
      <Link href={`/admin/clinics/${clinicId}`} className="secondary-button text-xs">
        Edit
      </Link>
      <button className="secondary-button text-xs text-emergency" onClick={handleDelete} disabled={working || !token}>
        Delete
      </button>
      {!token ? <span className="text-xs text-muted">Login required</span> : null}
    </div>
  );
}
