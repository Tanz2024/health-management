import Link from "next/link";
import SearchBar from "@/components/common/SearchBar";
import DoctorCard from "@/components/doctors/DoctorCard";
import Button from "@/components/ui/Button";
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

interface ClinicApi {
  id: string;
  name: string;
  area: string;
  city: string;
}

async function getDoctors(): Promise<DoctorApi[]> {
  return apiClient<DoctorApi[]>(endpoints.doctors);
}

async function getClinics(): Promise<ClinicApi[]> {
  return apiClient<ClinicApi[]>(endpoints.clinics);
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

export default async function HomePage() {
  const [doctors, clinics] = await Promise.all([getDoctors(), getClinics()]);
  const specialties = Array.from(
    new Set(doctors.map((doctor) => doctor.specialty).filter(Boolean))
  ).slice(0, 6);
  return (
    <div className="bg-background">
      <section className="section-pad relative overflow-hidden">
        <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full bg-gradient-to-br from-primary/20 via-teal/10 to-accent/10 blur-3xl" />
        <div className="section-shell relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="badge">Trusted care across Dhaka</span>
            <h1 className="mt-4 text-4xl font-semibold text-heading sm:text-5xl">
              Find the right specialist in Dhaka.
            </h1>
            <p className="mt-4 text-lg text-muted">
              Search verified doctors, compare fees, and book the earliest slots. Not a diagnosis tool. For
              emergencies, call local services immediately.
            </p>
            <div className="mt-6">
              <SearchBar />
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
              <span className="badge">BMDC verified</span>
              <span className="badge">Video consults</span>
              <span className="badge">Same-day slots</span>
            </div>
          </div>
          <div className="rounded-[32px] bg-section p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-heading">Symptom guide</h2>
            <p className="mt-2 text-sm text-muted">
              Answer a few questions to find the right specialist without self-diagnosing.
            </p>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold text-heading">Where do you feel discomfort?</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-600">
                  <span className="badge">Chest</span>
                  <span className="badge">Head</span>
                  <span className="badge">Skin</span>
                  <span className="badge">Joints</span>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold text-heading">How long has this lasted?</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-600">
                  <span className="badge">Less than 3 days</span>
                  <span className="badge">1 week+</span>
                </div>
              </div>
            </div>
            <Button className="mt-5 w-full">See matching specialists</Button>
          </div>
        </div>
      </section>

      <section className="section-pad bg-section">
        <div className="section-shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold text-heading">What makes MyHealth different</h2>
              <p className="mt-2 text-sm text-muted">
                Live availability, verified outcomes, and care that continues after the visit.
              </p>
            </div>
            <Link href="/doctors" className="text-sm font-semibold text-primary">
              Explore features
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Real-time availability + queue prediction",
                text: "See live slot inventory, estimated wait time, and best time to visit before booking."
              },
              {
                title: "Outcome-based trust layer",
                text: "Post-visit surveys power resolution rate, repeat-visit rate, and verified care signals."
              },
              {
                title: "Post-visit care timeline",
                text: "Automatic follow-ups, medicine reminders, and lab prompts keep care on track."
              },
              {
                title: "Transparent cost estimator",
                text: "Preview typical totals, add-on tests, and insurance or discount eligibility."
              },
              {
                title: "Patient-doctor chat with SLAs",
                text: "Message your doctor with clear response-time targets shown up front."
              }
            ].map((feature) => (
              <div key={feature.title} className="card p-6">
                <h3 className="text-lg font-semibold text-heading">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-section">
        <div className="section-shell">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-heading">Popular specialties</h2>
            <Link href="/doctors" className="text-sm font-semibold text-primary">
              View all
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.length === 0 ? (
              <div className="card p-5 text-sm text-muted">No specialties available yet.</div>
            ) : (
              specialties.map((specialty) => (
                <Link
                  key={specialty}
                  href={`/specialties/${specialty.toLowerCase()}`}
                  className="card flex items-center justify-between p-5"
                >
                  <span className="text-sm font-semibold text-heading">{specialty}</span>
                  <span className="text-xs text-muted">Explore</span>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-shell">
          <h2 className="text-2xl font-semibold text-heading">Top hospitals & clinics</h2>
          <p className="mt-2 text-sm text-muted">Trusted facilities with verified specialists.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clinics.length === 0 ? (
              <div className="card p-5 text-sm text-muted">No clinics listed yet.</div>
            ) : (
              clinics.slice(0, 6).map((clinic) => (
                <div key={clinic.id} className="card p-5">
                  <h3 className="text-sm font-semibold text-heading">{clinic.name}</h3>
                  <p className="mt-2 text-xs text-muted">{clinic.area}, {clinic.city}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="section-pad bg-section">
        <div className="section-shell">
          <h2 className="text-2xl font-semibold text-heading">How booking works</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Search",
                text: "Find specialists by symptoms, area, or availability."
              },
              {
                title: "Choose",
                text: "Compare fees, reviews, and clinic options."
              },
              {
                title: "Confirm",
                text: "Pick a slot and receive SMS confirmation instantly."
              }
            ].map((step) => (
              <div key={step.title} className="card p-6">
                <h3 className="text-lg font-semibold text-heading">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-shell">
          <div className="card p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-heading">Care for your whole family, in one place.</h2>
            <p className="mt-3 text-sm text-muted">
              Manage appointments, reports, and follow-ups for your parents, children, and loved ones
              without juggling multiple accounts.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/family-care" className="primary-button">
                Explore family care
              </Link>
              <Link href="/doctors" className="secondary-button">
                Find a doctor
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-section">
        <div className="section-shell">
          <div className="card p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-heading">Care that keeps people on track.</h2>
            <p className="mt-3 text-sm text-muted">
              Gentle reminders, streaks, milestones, and seasonal care prompts help patients build healthier routines
              and return for follow-ups that matter. Add medicine reminders, progress check-ins, and a care timeline
              so care continues between visits.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/growth-retention" className="primary-button">
                See growth systems
              </Link>
              <Link href="/help-center" className="secondary-button">
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-shell">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-heading">Verified doctors</h2>
            <Link href="/doctors" className="text-sm font-semibold text-primary">
              Browse all doctors
            </Link>
          </div>
          <div className="mt-6 space-y-4">
            {doctors.length === 0 ? (
              <div className="card p-5 text-sm text-muted">No doctors available yet.</div>
            ) : (
              doctors.slice(0, 3).map((doctor) => (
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
                  href={`/doctors/${doctor.id}`}
                  {...getReviewStats(doctor.reviews, doctor.chambers[0]?.clinic.area)}
                />
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
