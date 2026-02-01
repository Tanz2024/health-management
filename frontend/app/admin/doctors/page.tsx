import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";

interface DoctorApi {
  id: string;
  specialty: string;
  verified: boolean;
  user: { name: string; email: string };
}

async function getDoctors(): Promise<DoctorApi[]> {
  return apiClient<DoctorApi[]>(endpoints.doctors);
}

export default async function AdminDoctorsPage() {
  const doctors = await getDoctors();
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-2xl font-semibold text-heading">Doctor verification</h1>
        <p className="mt-2 text-sm text-muted">Review profiles and approve credentials.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {doctors.map((doctor) => (
          <div key={doctor.id} className="card p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-heading">{doctor.user.name}</h2>
              <span className="badge">{doctor.verified ? "Verified" : "Pending"}</span>
            </div>
            <p className="mt-2 text-sm text-muted">{doctor.specialty}</p>
            <p className="mt-1 text-xs text-muted">{doctor.user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
