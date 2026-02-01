import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";

interface ClinicDetail {
  id: string;
  name: string;
  address: string;
  area: string;
  city: string;
  phone?: string | null;
  verified: boolean;
}

async function getClinic(id: string): Promise<ClinicDetail> {
  return apiClient<ClinicDetail>(endpoints.clinic(id));
}

export default async function ClinicProfilePage({ params }: { params: { slug: string } }) {
  const clinic = await getClinic(params.slug);
  return (
    <div className="section-pad bg-background">
      <div className="section-shell space-y-6">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-heading">{clinic.name}</h1>
          <p className="mt-2 text-sm text-muted">
            {clinic.area}, {clinic.city} {clinic.verified ? "| Verified" : ""}
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-heading">Departments</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>General medicine</li>
              <li>Diagnostics</li>
              <li>Specialist clinics</li>
            </ul>
          </div>
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-heading">Contact</h2>
            <p className="mt-2 text-sm text-slate-600">{clinic.address}</p>
            <p className="mt-2 text-sm text-slate-600">
              Hotline: {clinic.phone ?? "Not listed"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
