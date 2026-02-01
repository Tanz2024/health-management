import DoctorFilters from "@/components/doctors/DoctorFilters";
import DoctorCard from "@/components/doctors/DoctorCard";
import Pagination from "@/components/common/Pagination";
import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { Info } from "@phosphor-icons/react/dist/ssr";

interface DoctorApi {
  id: string;
  fee: number;
  specialty: string;
  verified: boolean;
  avgWaitMinutes: number | null;
  user: { name: string };
  chambers: Array<{ clinic: { name: string; area: string } }>;
  reviews?: Array<{ rating: number; comment: string | null; createdAt: string }>;
}

async function getDoctors(): Promise<DoctorApi[]> {
  return apiClient<DoctorApi[]>(endpoints.doctors);
}

function getReviewStats(reviews: DoctorApi["reviews"] = [], area?: string) {
  const reviewCount = reviews.length;
  const rating =
    reviewCount > 0 ? reviews.reduce((total, review) => total + review.rating, 0) / reviewCount : 0;
  const reviewWithComment = [...reviews]
    .filter((review) => review.comment)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];
  const highlight = reviewWithComment?.comment ?? undefined;
  const labels: string[] = [];

  if (rating >= 4.8 && reviewCount >= 20) {
    labels.push("Top rated this month");
  }
  if (reviewCount >= 100) {
    labels.push("Most booked");
  } else if (reviewCount >= 10 && reviewCount < 20) {
    labels.push("Rising this month");
  }

  const trustLabel = area
    ? reviewCount >= 80
      ? `Most booked in ${area}`
      : `Popular in ${area}`
    : undefined;

  return { rating, reviewCount, highlight, labels, trustLabel };
}

export default async function DoctorsPage({ searchParams }: { searchParams?: { search?: string } }) {
  const doctors = await getDoctors();
  const query = searchParams?.search?.toLowerCase().trim();
  const filteredDoctors = query
    ? doctors.filter((doctor) =>
        doctor.user.name.toLowerCase().includes(query) || doctor.specialty.toLowerCase().includes(query)
      )
    : doctors;
  return (
    <div className="section-pad bg-background">
      <div className="section-shell">
        <div className="mb-6 flex flex-col gap-2">
          <h1 className="text-3xl font-semibold text-heading">Find doctors</h1>
          <p className="text-sm text-muted">Filter by specialty, area, and availability.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <DoctorFilters />
          <div className="space-y-4">
            <div className="card flex flex-wrap items-center justify-between gap-3 p-4 text-sm text-slate-600">
              <span>{doctors.length} doctors available</span>
              <div className="flex items-center gap-2">
                <span>Sort by</span>
                <select className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
                  <option>Soonest available</option>
                  <option>Highest rated</option>
                  <option>Lowest fee</option>
                </select>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              <span className="mr-1 inline-flex items-center gap-1">
                <Info size={14} />
                Rankings blend verified ratings, recent review volume, doctor verification, appointment completion rate,
                and response speed. Labels highlight trends like Top rated this month, Most booked, or Fast responder.
              </span>
            </p>
            {filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                name={doctor.user.name}
                specialty={doctor.specialty}
                experience="Experience varies"
                fee={`BDT ${doctor.fee}`}
                location={
                  doctor.chambers[0]
                    ? `${doctor.chambers[0].clinic.name}, ${doctor.chambers[0].clinic.area}`
                    : "Dhaka"
                }
                nextAvailable="Next slots available"
                queueLabel={
                  typeof doctor.avgWaitMinutes === "number"
                    ? `Live queue ~${Math.max(2, Math.round(doctor.avgWaitMinutes / 6))} ahead`
                    : "Live queue updating"
                }
                bestTimeLabel="Best time: 2-4 PM"
                responseTimeLabel="Chat SLA: <15 min"
                costEstimate={`Estimate: BDT ${doctor.fee}+`}
                verified={doctor.verified}
                avgWaitMinutes={doctor.avgWaitMinutes ?? undefined}
                {...getReviewStats(doctor.reviews, doctor.chambers[0]?.clinic.area)}
                href={`/doctors/${doctor.id}`}
              />
            ))}
            <Pagination />
          </div>
        </div>
      </div>
    </div>
  );
}
