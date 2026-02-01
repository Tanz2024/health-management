import DoctorCard from "@/components/doctors/DoctorCard";
import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";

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

async function getDoctors(specialty: string): Promise<DoctorApi[]> {
  return apiClient<DoctorApi[]>(`${endpoints.doctors}?specialty=${encodeURIComponent(specialty)}`);
}

function toTitleCase(value: string) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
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

export default async function SpecialtyPage({ params }: { params: { slug: string } }) {
  const specialty = toTitleCase(params.slug);
  const doctors = await getDoctors(specialty);
  return (
    <div className="section-pad bg-background">
      <div className="section-shell">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-heading">{specialty} specialists</h1>
          <p className="mt-2 text-sm text-muted">
            Verified specialists available across Dhaka with in-person and video options.
          </p>
        </div>
        <div className="mt-6 space-y-4">
          {doctors.length === 0 ? (
            <div className="card p-5 text-sm text-muted">No doctors listed for this specialty yet.</div>
          ) : (
            doctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                name={doctor.user.name}
                specialty={doctor.specialty}
                experience="Experience not listed"
                fee={`BDT ${doctor.fee}`}
                location={
                  doctor.chambers[0]
                    ? `${doctor.chambers[0].clinic.name}, ${doctor.chambers[0].clinic.area}`
                    : "Dhaka"
                }
                nextAvailable="Next slots available"
                verified={doctor.verified}
                avgWaitMinutes={doctor.avgWaitMinutes ?? undefined}
                href={`/doctors/${doctor.id}`}
                {...getReviewStats(doctor.reviews, doctor.chambers[0]?.clinic.area)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
