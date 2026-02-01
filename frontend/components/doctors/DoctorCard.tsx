import Link from "next/link";
import Button from "@/components/ui/Button";
import { MapPin, Sparkle, Star, UserCircle } from "@phosphor-icons/react/dist/ssr";

interface DoctorCardProps {
  name: string;
  specialty: string;
  experience: string;
  fee: string;
  location: string;
  nextAvailable: string;
  queueLabel?: string;
  bestTimeLabel?: string;
  responseTimeLabel?: string;
  costEstimate?: string;
  resolutionRate?: string;
  repeatVisitRate?: string;
  rating: number;
  reviewCount: number;
  avgWaitMinutes?: number;
  highlight?: string;
  trustLabel?: string;
  labels?: string[];
  verified: boolean;
  href?: string;
}

export default function DoctorCard({
  name,
  specialty,
  experience,
  fee,
  location,
  nextAvailable,
  queueLabel,
  bestTimeLabel,
  responseTimeLabel,
  costEstimate,
  resolutionRate,
  repeatVisitRate,
  rating,
  reviewCount,
  avgWaitMinutes,
  highlight,
  trustLabel,
  labels,
  verified,
  href
}: DoctorCardProps) {
  return (
    <div className="card flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-1 items-start gap-4">
        <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-primary">
          <UserCircle size={36} />
        </div>
        <div className="min-w-0">
          {href ? (
            <Link href={href} className="text-lg font-semibold text-heading hover:underline">
              {name}
            </Link>
          ) : (
            <h3 className="text-lg font-semibold text-heading">{name}</h3>
          )}
          <p className="mt-1 text-sm text-muted">{specialty}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1">
              <Star size={16} className="text-amber-400" />
              {rating.toFixed(2)} Avg {reviewCount} reviews
            </span>
            <span className="text-xs text-slate-400">{verified ? "Verified" : "Not verified"}</span>
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
            <MapPin size={16} className="text-slate-400" />
            <span>{location}</span>
          </div>
          {highlight ? (
            <p className="mt-3 text-sm text-slate-500">
              {highlight}
            </p>
          ) : null}
          <p className="mt-3 text-sm text-slate-500">
            Next available {nextAvailable.toLowerCase()}
          </p>
          {queueLabel || bestTimeLabel || responseTimeLabel || costEstimate || resolutionRate || repeatVisitRate ? (
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-500">
              {queueLabel ? <span className="badge">{queueLabel}</span> : null}
              {bestTimeLabel ? <span className="badge">{bestTimeLabel}</span> : null}
              {responseTimeLabel ? <span className="badge">{responseTimeLabel}</span> : null}
              {costEstimate ? <span className="badge">{costEstimate}</span> : null}
              {resolutionRate ? <span className="badge">{resolutionRate}</span> : null}
              {repeatVisitRate ? <span className="badge">{repeatVisitRate}</span> : null}
            </div>
          ) : null}
        </div>
      </div>
      <div className="flex flex-col gap-2 text-sm text-slate-600 md:items-end">
        <span className="text-lg font-semibold text-heading">{fee}</span>
        {href ? (
          <Link href={href} className="primary-button">
            Book
          </Link>
        ) : (
          <Button>Book</Button>
        )}
        {href ? (
          <Link href={href} className="text-xs font-semibold text-primary hover:underline">
            View profile
          </Link>
        ) : null}
        <div className="flex gap-2 text-xs text-slate-500">
          <span>Call</span>
          <span>WhatsApp</span>
        </div>
      </div>
    </div>
  );
}
