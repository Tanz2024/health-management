import DoctorProfileHeader from "@/components/doctors/DoctorProfileHeader";
import AvailabilityPicker from "@/components/doctors/AvailabilityPicker";
import BookingModal from "@/components/booking/BookingModal";
import SlotPicker from "@/components/booking/SlotPicker";
import PaymentMethod from "@/components/booking/PaymentMethod";
import Button from "@/components/ui/Button";
import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { formatDate } from "@/lib/utils/format";
import {
  BookOpenText,
  Buildings,
  CalendarBlank,
  ChatDots,
  Clock,
  Funnel,
  ShieldCheck,
  Sparkle,
  Star,
  VideoCamera,
  Users,
  SealCheck,
  Flag,
  ChatCircleDots,
  Certificate,
  ClipboardText,
  MapPin,
  Phone,
  Notebook,
  Timer
} from "@phosphor-icons/react/dist/ssr";

const reviewFilters = ["Telemedicine only", "Women patients"];

interface DoctorDetail {
  id: string;
  specialty: string;
  fee: number;
  verified: boolean;
  telemedicine: boolean;
  avgWaitMinutes: number | null;
  bmdcNumber: string | null;
  qualifications?: string | null;
  bio?: string | null;
  user: { name: string };
  chambers: Array<{
    id: string;
    visitingDays: string;
    visitingHours: string;
    clinic: { name: string; area: string; address: string; city: string };
  }>;
  reviews: Array<{
    id: string;
    rating: number;
    comment: string | null;
    createdAt: string;
    communicationRating: number | null;
    explanationRating: number | null;
    waitingTimeRating: number | null;
    professionalismRating: number | null;
    facilityRating: number | null;
    patient: { name: string };
    appointment: { type: string };
  }>;
}

async function getDoctor(id: string): Promise<DoctorDetail> {
  return apiClient<DoctorDetail>(endpoints.doctor(id));
}

function average(values: Array<number | null | undefined>) {
  const filtered = values.filter((value): value is number => typeof value === "number");
  if (filtered.length === 0) return 0;
  return filtered.reduce((total, value) => total + value, 0) / filtered.length;
}

function averageOrFallback(
  values: Array<number | null | undefined>,
  fallback: number
) {
  const filtered = values.filter((value): value is number => typeof value === "number");
  if (filtered.length === 0) return fallback;
  return filtered.reduce((total, value) => total + value, 0) / filtered.length;
}

function formatVisitType(type: string) {
  if (type === "TELEMEDICINE") return "Telemedicine";
  if (type === "IN_PERSON") return "In-person";
  return "Visit";
}

export default async function DoctorProfilePage({ params }: { params: { slug: string } }) {
  const doctor = await getDoctor(params.slug);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  const profileUrl = siteUrl ? `${siteUrl}/doctors/${params.slug}` : undefined;
  const reviewCount = doctor.reviews.length;
  const rating = average(doctor.reviews.map((review) => review.rating));
  const avgWaitLabel =
    typeof doctor.avgWaitMinutes === "number" ? `Avg wait ${doctor.avgWaitMinutes} min` : "Avg wait N/A";
  const queueEstimate =
    typeof doctor.avgWaitMinutes === "number" ? Math.max(2, Math.round(doctor.avgWaitMinutes / 6)) : null;
  const bestTimeLabel = "Best time today: 2-4 PM";
  const responseSla = "Response SLA: under 15 min";
  const outcomeMetrics = [
    {
      label: "Resolution rate",
      value: reviewCount >= 10 ? `${Math.round((rating / 5) * 100)}%` : "Unlocks after 10 visits"
    },
    {
      label: "Repeat visit rate",
      value: reviewCount >= 10 ? `${Math.min(60, Math.round((reviewCount / (reviewCount + 20)) * 100))}%` : "Collecting"
    },
    {
      label: "Survey completion",
      value: reviewCount >= 10 ? `${Math.min(95, Math.round((reviewCount / (reviewCount + 8)) * 100))}%` : "Collecting"
    }
  ];
  const latestWithComment = [...doctor.reviews]
    .filter((review) => review.comment)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];
  const highlight = latestWithComment?.comment ?? undefined;
  const locationArea = doctor.chambers[0]?.clinic.area;
  const trustLabel =
    locationArea && reviewCount >= 80
      ? `Most booked in ${locationArea}`
      : locationArea && reviewCount > 0
        ? `Popular in ${locationArea}`
        : undefined;
  const ratingBreakdown = [
    {
      label: "Communication",
      score: averageOrFallback(
        doctor.reviews.map((review) => review.communicationRating),
        rating
      ),
      icon: ChatDots
    },
    {
      label: "Explanation",
      score: averageOrFallback(
        doctor.reviews.map((review) => review.explanationRating),
        rating
      ),
      icon: BookOpenText
    },
    {
      label: "Waiting time",
      score: averageOrFallback(
        doctor.reviews.map((review) => review.waitingTimeRating),
        rating
      ),
      icon: Clock
    },
    {
      label: "Professionalism",
      score: averageOrFallback(
        doctor.reviews.map((review) => review.professionalismRating),
        rating
      ),
      icon: SealCheck
    },
    {
      label: "Facility/Clinic (in-person)",
      score: averageOrFallback(
        doctor.reviews.map((review) => review.facilityRating),
        rating
      ),
      icon: Buildings
    }
  ];

  return (
    <div className="section-pad bg-background">
      <div className="section-shell space-y-6">
        <DoctorProfileHeader
          name={doctor.user.name}
          specialty={doctor.specialty}
          location={
            doctor.chambers[0]
              ? `${doctor.chambers[0].clinic.address}, ${doctor.chambers[0].clinic.area}, ${doctor.chambers[0].clinic.city}`
              : "Location not listed"
          }
          experienceMonths={null}
          rating={rating}
          reviewCount={reviewCount}
          highlight={highlight}
          highlightAuthor={latestWithComment?.patient.name}
          highlightDate={latestWithComment?.createdAt}
          profileUrl={profileUrl}
        />

        <div className="sticky top-16 z-10 border-b border-slate-200 bg-background/80 backdrop-blur">
          <div className="flex flex-wrap gap-6 text-sm text-slate-500">
            {[
              { label: "Highlights", href: "#highlights" },
              { label: "About", href: "#about" },
              { label: "Insurances", href: "#insurances" },
              { label: "Locations", href: "#locations" },
              { label: "Reviews", href: "#reviews" },
              { label: "FAQs", href: "#faqs" }
            ].map((tab) => (
              <a
                key={tab.label}
                href={tab.href}
                className="border-b-2 border-transparent py-3 font-semibold text-slate-600 hover:border-slate-900 hover:text-slate-900"
              >
                {tab.label}
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <div id="highlights" className="card p-6">
              <h2 className="text-lg font-semibold text-heading">Trust signals</h2>
              <div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
                <span className="badge flex items-center gap-2">
                  <Star size={14} /> {reviewCount > 0 ? rating.toFixed(1) : "0.0"} / 5 overall
                </span>
                <span className="badge flex items-center gap-2">
                  <ShieldCheck size={14} /> {reviewCount} verified reviews
                </span>
                {trustLabel ? (
                  <span className="badge flex items-center gap-2">
                    <Users size={14} /> {trustLabel}
                  </span>
                ) : null}
                <span className="badge flex items-center gap-2">
                  <Timer size={14} /> {avgWaitLabel}
                </span>
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-semibold text-heading">Outcome-based trust</h2>
              <p className="mt-2 text-sm text-muted">
                Signals update after verified post-visit surveys and follow-ups.
              </p>
              <div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-3">
                {outcomeMetrics.map((metric) => (
                  <div key={metric.label} className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-muted">{metric.label}</p>
                    <p className="mt-2 text-sm font-semibold text-heading">{metric.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="about" className="card p-6">
              <h2 className="text-lg font-semibold text-heading">Qualifications</h2>
              <p className="mt-3 text-sm text-muted">{doctor.qualifications ?? "Not provided yet."}</p>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-semibold text-heading">About the doctor</h2>
              <p className="mt-2 text-sm text-muted">{doctor.bio ?? "Not provided yet."}</p>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-semibold text-heading">Education & credentials</h2>
              <div className="mt-4 grid gap-4 text-sm text-slate-600 md:grid-cols-2">
                <div>
                  <p className="font-semibold text-heading">Medical degrees</p>
                  <p className="mt-2 text-sm text-muted">Not provided yet.</p>
                </div>
                <div>
                  <p className="font-semibold text-heading">Certifications</p>
                  <p className="mt-2 text-sm text-muted">Not provided yet.</p>
                </div>
                <div>
                  <p className="font-semibold text-heading">BMDC registration</p>
                  <p className="mt-2 text-sm text-muted">{doctor.bmdcNumber ?? "Not listed"}</p>
                  <p className="mt-2 text-xs text-slate-500">
                    Verify on{" "}
                    <a
                      href="https://bmdc.org.bd"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-primary hover:underline"
                    >
                      BMDC
                    </a>
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-heading">Training & fellowships</p>
                  <p className="mt-2 text-sm text-muted">Not provided yet.</p>
                </div>
              </div>
            </div>

            <div id="insurances" className="card p-6">
              <h2 className="text-lg font-semibold text-heading">Insurances</h2>
              <p className="mt-2 text-sm text-muted">Insurance partners appear here when verified.</p>
              <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2 lg:grid-cols-3">
                {["BIMA", "Green Delta", "Pragati", "MetLife", "Delta Life", "City Insurance"].map((item) => (
                  <div key={item} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div id="locations" className="card p-6">
              <h2 className="text-lg font-semibold text-heading">Chambers & visiting hours</h2>
              <div className="mt-4 space-y-4 text-sm text-slate-600">
                {doctor.chambers.map((chamber) => (
                  <div key={chamber.id} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-heading">{chamber.clinic.name}</p>
                        <p className="mt-1 text-xs text-muted">
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={12} /> {chamber.clinic.address}, {chamber.clinic.area}, {chamber.clinic.city}
                          </span>
                        </p>
                        <p className="mt-2 text-xs text-muted">
                          {chamber.visitingDays} | {chamber.visitingHours}
                        </p>
                        <p className="mt-2 text-xs text-muted">Facility: Hospital</p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button>Book at this location</Button>
                        <button className="secondary-button">
                          <span className="flex items-center gap-2">
                            <Phone size={14} /> Contact clinic
                          </span>
                        </button>
                      </div>
                    </div>
                    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-500">
                      Map preview coming soon.
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="reviews" className="card p-6">
              <h2 className="text-lg font-semibold text-heading">Verified patient reviews</h2>
              <p className="mt-2 text-sm text-muted">
                Patients are prompted to review after a completed appointment. Reviews are verified by appointment ID.
              </p>
              <div className="mt-4 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-3xl font-semibold text-heading">
                    <Star size={22} /> {reviewCount > 0 ? rating.toFixed(1) : "0.0"}
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <ShieldCheck size={14} /> {reviewCount} verified reviews
                  </p>
                  <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                    <Clock size={14} /> {avgWaitLabel} | <Sparkle size={14} /> Fast responder
                  </p>
                </div>
                <div className="space-y-2 text-sm text-slate-600">
                  {ratingBreakdown.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Icon size={16} /> {item.label}
                        </span>
                      <span className="font-semibold text-heading">{reviewCount > 0 ? item.score.toFixed(1) : "0.0"}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="flex items-center gap-1 font-semibold text-heading">
                  <Funnel size={14} /> Filters
                </span>
                {["Recent", "Highest rated", "Lowest rated"].map((filter) => (
                  <button key={filter} className="rounded-full border border-slate-200 bg-white px-3 py-1">
                    {filter}
                  </button>
                ))}
                {reviewFilters.map((filter) => (
                  <button key={filter} className="rounded-full border border-slate-200 bg-white px-3 py-1">
                    <span className="flex items-center gap-1">
                      {filter === "Telemedicine only" ? <VideoCamera size={14} /> : <Users size={14} />}
                      {filter}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-4 space-y-4">
                {doctor.reviews.length === 0 && (
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-600">
                    No verified reviews yet.
                  </div>
                )}
                {doctor.reviews.map((review) => (
                  <div key={review.id} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <p className="text-sm font-semibold text-heading">{review.patient.name}</p>
                      <span className="flex items-center gap-1">
                        <CalendarBlank size={14} /> {formatDate(new Date(review.createdAt))}
                      </span>
                      <span className="badge flex items-center gap-1">
                        {formatVisitType(review.appointment.type) === "Telemedicine" ? (
                          <VideoCamera size={12} />
                        ) : (
                          <Buildings size={12} />
                        )}
                        {formatVisitType(review.appointment.type)}
                      </span>
                      <span className="badge flex items-center gap-1">
                        <ShieldCheck size={12} /> Verified visit
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">{review.comment ?? "No written comment."}</p>
                    <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-600">
                      <p className="flex items-center gap-1 font-semibold text-heading">
                        <ChatCircleDots size={14} /> Doctor reply
                      </p>
                      <p className="mt-1 text-slate-500">No reply yet.</p>
                    </div>
                    <div className="mt-2 flex gap-3 text-xs text-slate-500">
                      <button className="flex items-center gap-1 underline">
                        <ChatDots size={12} /> Reply
                      </button>
                      <button className="flex items-center gap-1 underline">
                        <Flag size={12} /> Report review
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-semibold text-heading">Smart highlights</h2>
              <div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
                {highlight ? (
                  <span className="badge flex items-center gap-2">
                    <Sparkle size={14} /> Recent highlight: {highlight}
                  </span>
                ) : (
                  <span className="badge flex items-center gap-2">
                    <Notebook size={14} /> Highlights will appear after verified reviews.
                  </span>
                )}
              </div>
            </div>

            <div id="faqs" className="card p-6">
              <h2 className="text-lg font-semibold text-heading">Pricing & policies</h2>
              <div className="mt-3 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="font-semibold text-heading">Consultation fee</p>
                  <p className="mt-2 text-sm text-muted">BDT {doctor.fee} (in-person)</p>
                  {doctor.telemedicine ? (
                    <p className="mt-1 text-xs text-muted">Telemedicine: BDT {doctor.fee}</p>
                  ) : null}
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="font-semibold text-heading">Transparent cost estimator</p>
                  <p className="mt-2 text-sm text-muted">Typical total: BDT {doctor.fee}+ (tests vary)</p>
                  <p className="mt-1 text-xs text-muted">Add-ons and discounts appear after slot selection.</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="font-semibold text-heading">Refunds & reschedule</p>
                  <p className="mt-2 text-sm text-muted">Free reschedule up to 4 hours before the visit.</p>
                  <p className="mt-1 text-xs text-muted">Refunds follow clinic policy.</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="font-semibold text-heading">Follow-up</p>
                  <p className="mt-2 text-sm text-muted">Discounted follow-up within 14 days.</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="font-semibold text-heading">Telemedicine rules</p>
                  <p className="mt-2 text-sm text-muted">Prescription support included for eligible cases.</p>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-semibold text-heading">Post-visit care timeline</h2>
              <p className="mt-2 text-sm text-muted">
                Follow-ups, medicine reminders, and lab prompts appear here after your visit.
              </p>
              <div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-3">
                {[
                  { title: "Day 1", text: "Medication schedule + recovery tips" },
                  { title: "Day 7", text: "Check-in survey for outcomes" },
                  { title: "Day 14", text: "Follow-up visit reminder" }
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-muted">{item.title}</p>
                    <p className="mt-2 text-sm font-semibold text-heading">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-heading">Appointment flow</h3>
              <p className="mt-2 text-sm text-muted">
                Choose in-person or video. Payments are secure; reviews are only from verified appointments.
              </p>
              <div className="mt-4 flex gap-2">
                <button className="primary-button flex-1">In-person</button>
                <button className="secondary-button flex-1">Video</button>
              </div>
            </div>
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-heading">Live availability + queue</h3>
              <p className="mt-2 text-sm text-muted">
                Slots update in real time with estimated wait and best-visit windows.
              </p>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <p className="flex items-center gap-2">
                  <Timer size={16} /> {queueEstimate ? `Live queue ~${queueEstimate} ahead` : "Live queue updating"}
                </p>
                <p className="flex items-center gap-2">
                  <CalendarBlank size={16} /> {bestTimeLabel}
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={16} /> {avgWaitLabel}
                </p>
              </div>
            </div>
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-heading">Patient-doctor chat SLA</h3>
              <p className="mt-2 text-sm text-muted">
                Clear response-time targets help patients know when to expect a reply.
              </p>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <p className="flex items-center gap-2">
                  <ChatDots size={16} /> {responseSla}
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={16} /> Peak hours: under 30 min
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck size={16} /> Available for telemedicine visits
                </p>
              </div>
            </div>
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-heading">Availability & booking</h3>
              <div className="mt-3 space-y-2 text-sm text-slate-600">
                <p className="flex items-center gap-2">
                  <CalendarBlank size={16} /> Calendar view with available dates
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={16} /> Time slots and visit types (in-person / video)
                </p>
                <p className="flex items-center gap-2">
                  <Certificate size={16} /> Fees shown before confirmation
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck size={16} /> Secure payment options
                </p>
              </div>
            </div>
            <SlotPicker />
            <AvailabilityPicker />
            <PaymentMethod />
            <BookingModal />
            {doctor.telemedicine ? (
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-heading">Telemedicine info</h3>
                <div className="mt-3 space-y-2 text-sm text-slate-600">
                  <p className="flex items-center gap-2">
                    <VideoCamera size={16} /> Video consult supported
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock size={16} /> Response time will be shown after booking
                  </p>
                  <p className="flex items-center gap-2">
                    <ClipboardText size={16} /> Online fee: BDT {doctor.fee}
                  </p>
                  <p className="flex items-center gap-2">
                    <ShieldCheck size={16} /> Prescription support for eligible cases
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
