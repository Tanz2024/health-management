import Link from "next/link";
import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";

interface ClinicApi {
  id: string;
  name: string;
  area: string;
  city: string;
  verified: boolean;
}

async function getClinics(): Promise<ClinicApi[]> {
  return apiClient<ClinicApi[]>(endpoints.clinics);
}

export default async function ClinicsPage({ searchParams }: { searchParams?: { search?: string } }) {
  const clinics = await getClinics();
  const query = searchParams?.search?.toLowerCase().trim();
  const filteredClinics = query
    ? clinics.filter((clinic) => clinic.name.toLowerCase().includes(query) || clinic.area.toLowerCase().includes(query))
    : clinics;
  return (
    <div className="section-pad bg-background">
      <div className="section-shell">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-heading">Clinics & hospitals</h1>
          <p className="mt-2 text-sm text-muted">Verified facilities with trusted specialists.</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {filteredClinics.length === 0 ? (
            <div className="card p-5 text-sm text-muted">No clinics found for that search.</div>
          ) : (
            filteredClinics.map((clinic) => (
              <Link key={clinic.id} href={`/clinics/${clinic.id}`} className="card p-5">
                <h3 className="text-sm font-semibold text-heading">{clinic.name}</h3>
                <p className="mt-1 text-xs text-muted">
                  {clinic.area} | {clinic.city} {clinic.verified ? "| Verified" : ""}
                </p>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
