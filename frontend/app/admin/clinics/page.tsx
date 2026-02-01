"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { endpoints } from "@/lib/api/endpoints";
import ClinicActions from "@/components/admin/ClinicActions";

interface Clinic {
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
const PAGE_SIZE = 8;

export default function AdminClinicsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const page = Number(searchParams.get("page") ?? "1");
  const q = searchParams.get("q") ?? "";
  const area = searchParams.get("area") ?? "";
  const city = searchParams.get("city") ?? "";
  const verified = searchParams.get("verified") ?? "";
  const sort = searchParams.get("sort") ?? "newest";

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (area) params.set("area", area);
    if (city) params.set("city", city);
    if (verified) params.set("verified", verified);
    if (sort && sort !== "newest") params.set("sort", sort);
    params.set("skip", String((page - 1) * PAGE_SIZE));
    params.set("take", String(PAGE_SIZE));
    return params.toString();
  }, [q, area, city, verified, sort, page]);

  useEffect(() => {
    const fetchClinics = async () => {
      try {
        setLoading(true);
        setError("");
        const token = window.localStorage.getItem("myhealth_token");
        if (!token) {
          setClinics([]);
          setError("Login required for admin access.");
          return;
        }
        const response = await fetch(`${API_BASE}${endpoints.adminClinics}?${queryString}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) {
          throw new Error("Failed to load clinics.");
        }
        const data = (await response.json()) as Clinic[];
        setClinics(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unexpected error.");
      } finally {
        setLoading(false);
      }
    };
    fetchClinics();
  }, [queryString, refreshKey]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    const nextQ = String(formData.get("q") ?? "").trim();
    const nextArea = String(formData.get("area") ?? "").trim();
    const nextCity = String(formData.get("city") ?? "").trim();
    const nextVerified = String(formData.get("verified") ?? "");
    const nextSort = String(formData.get("sort") ?? "newest");
    if (nextQ) params.set("q", nextQ);
    if (nextArea) params.set("area", nextArea);
    if (nextCity) params.set("city", nextCity);
    if (nextVerified) params.set("verified", nextVerified);
    if (nextSort && nextSort !== "newest") params.set("sort", nextSort);
    router.push(`/admin/clinics?${params.toString()}`);
  };

  const handlePage = (nextPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(nextPage));
    router.push(`/admin/clinics?${params.toString()}`);
  };

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-2xl font-semibold text-heading">Clinic listings</h1>
        <p className="mt-2 text-sm text-muted">Manage partner clinics and service coverage.</p>
      </div>
      <form onSubmit={handleSearch} className="card grid gap-4 p-5 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr_auto]">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search clinic name"
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
        />
        <input
          name="area"
          defaultValue={area}
          placeholder="Area"
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
        />
        <input
          name="city"
          defaultValue={city}
          placeholder="City"
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
        />
        <select
          name="verified"
          defaultValue={verified}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
        >
          <option value="">All status</option>
          <option value="true">Verified</option>
          <option value="false">Pending</option>
        </select>
        <select
          name="sort"
          defaultValue={sort}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
        >
          <option value="newest">Newest first</option>
          <option value="verified">Verified first</option>
        </select>
        <button type="submit" className="primary-button">
          Apply
        </button>
      </form>
      {loading ? (
        <div className="card p-6 text-sm text-muted">Loading clinics...</div>
      ) : error ? (
        <div className="card p-6 text-sm text-emergency">{error}</div>
      ) : clinics.length === 0 ? (
        <div className="card p-6 text-sm text-muted">No clinics found.</div>
      ) : (
      <div className="grid gap-4 md:grid-cols-2">
        {clinics.map((clinic) => (
          <div key={clinic.id} className="card p-5">
            <div className="flex items-center justify-between">
              <Link href={`/admin/clinics/${clinic.id}`} className="text-lg font-semibold text-heading">
                {clinic.name}
              </Link>
              <span className="badge">{clinic.verified ? "Verified" : "Pending"}</span>
            </div>
            <p className="mt-2 text-sm text-muted">
              {clinic.area} | {clinic.city}
            </p>
            <p className="mt-2 text-xs text-muted">Created {new Date(clinic.createdAt).toLocaleDateString()}</p>
            <p className="text-xs text-muted">Updated {new Date(clinic.updatedAt).toLocaleDateString()}</p>
            <ClinicActions
              clinicId={clinic.id}
              verified={clinic.verified}
              onUpdated={() => setRefreshKey((prev) => prev + 1)}
            />
          </div>
        ))}
      </div>
      )}
      <div className="flex items-center justify-between">
        <button
          className="secondary-button"
          onClick={() => handlePage(Math.max(1, page - 1))}
          disabled={page <= 1}
        >
          Prev
        </button>
        <span className="text-sm text-muted">Page {page}</span>
        <button className="secondary-button" onClick={() => handlePage(page + 1)} disabled={clinics.length < PAGE_SIZE}>
          Next
        </button>
      </div>
    </div>
  );
}
