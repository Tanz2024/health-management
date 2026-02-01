"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { endpoints } from "@/lib/api/endpoints";

interface ClinicDetail {
  id: string;
  name: string;
  address: string;
  area: string;
  city: string;
  phone?: string;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export default function AdminClinicDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [clinic, setClinic] = useState<ClinicDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const token = window.localStorage.getItem("myhealth_token");
        const response = await fetch(`${API_BASE}${endpoints.adminClinic(params.id)}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined
        });
        if (!response.ok) {
          throw new Error("Failed to load clinic.");
        }
        const data = (await response.json()) as ClinicDetail;
        setClinic(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unexpected error.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [params.id]);

  const handleSave = async () => {
    if (!clinic) return;
    try {
      setSaving(true);
      const token = window.localStorage.getItem("myhealth_token");
      const response = await fetch(`${API_BASE}${endpoints.adminClinic(clinic.id)}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          name: clinic.name,
          address: clinic.address,
          area: clinic.area,
          city: clinic.city,
          phone: clinic.phone,
          verified: clinic.verified
        })
      });
      if (!response.ok) {
        throw new Error("Failed to save clinic.");
      }
      const data = (await response.json()) as ClinicDetail;
      setClinic(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="card p-6 text-sm text-muted">Loading clinic...</div>;
  }

  if (error) {
    return <div className="card p-6 text-sm text-emergency">{error}</div>;
  }

  if (!clinic) {
    return <div className="card p-6 text-sm text-muted">Clinic not found.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-2xl font-semibold text-heading">Edit clinic</h1>
        <p className="mt-2 text-sm text-muted">Update clinic details and verification status.</p>
      </div>
      <div className="card grid gap-4 p-6 md:grid-cols-2">
        <label className="text-sm text-muted">
          Name
          <input
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
            value={clinic.name}
            onChange={(event) => setClinic({ ...clinic, name: event.target.value })}
          />
        </label>
        <label className="text-sm text-muted">
          Address
          <input
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
            value={clinic.address}
            onChange={(event) => setClinic({ ...clinic, address: event.target.value })}
          />
        </label>
        <label className="text-sm text-muted">
          Area
          <input
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
            value={clinic.area}
            onChange={(event) => setClinic({ ...clinic, area: event.target.value })}
          />
        </label>
        <label className="text-sm text-muted">
          City
          <input
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
            value={clinic.city}
            onChange={(event) => setClinic({ ...clinic, city: event.target.value })}
          />
        </label>
        <label className="text-sm text-muted">
          Phone
          <input
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
            value={clinic.phone ?? ""}
            onChange={(event) => setClinic({ ...clinic, phone: event.target.value })}
          />
        </label>
        <label className="text-sm text-muted">
          Verified
          <select
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
            value={clinic.verified ? "true" : "false"}
            onChange={(event) => setClinic({ ...clinic, verified: event.target.value === "true" })}
          >
            <option value="true">Verified</option>
            <option value="false">Pending</option>
          </select>
        </label>
      </div>
      <div className="card p-6 text-sm text-muted">
        <p>Created {new Date(clinic.createdAt).toLocaleString()}</p>
        <p>Updated {new Date(clinic.updatedAt).toLocaleString()}</p>
      </div>
      <div className="flex gap-3">
        <button className="primary-button" onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save changes"}
        </button>
        <button className="secondary-button" onClick={() => router.back()}>
          Back
        </button>
      </div>
    </div>
  );
}
