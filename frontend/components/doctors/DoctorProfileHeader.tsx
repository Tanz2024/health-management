 "use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, MapPin, Star, ShareNetwork, WhatsappLogo, MessengerLogo } from "@phosphor-icons/react/dist/ssr";
import { formatDate } from "@/lib/utils/format";

interface DoctorProfileHeaderProps {
  name: string;
  specialty: string;
  location: string;
  experienceMonths?: number | null;
  rating: number;
  reviewCount: number;
  highlight?: string;
  highlightAuthor?: string;
  highlightDate?: string;
  profileUrl?: string;
}

export default function DoctorProfileHeader({
  name,
  specialty,
  location,
  experienceMonths,
  rating,
  reviewCount,
  highlight,
  highlightAuthor,
  highlightDate,
  profileUrl
}: DoctorProfileHeaderProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [shareStatus, setShareStatus] = useState<"idle" | "copied">("idle");

  useEffect(() => {
    if (!profileUrl) return;
    const stored = window.localStorage.getItem("myhealth_favorites") ?? "[]";
    try {
      const favorites = JSON.parse(stored) as string[];
      setIsFavorite(favorites.includes(profileUrl));
    } catch {
      setIsFavorite(false);
    }
  }, [profileUrl]);

  const toggleFavorite = () => {
    if (!profileUrl) return;
    const stored = window.localStorage.getItem("myhealth_favorites") ?? "[]";
    try {
      const favorites = JSON.parse(stored) as string[];
      const next = favorites.includes(profileUrl)
        ? favorites.filter((item) => item !== profileUrl)
        : [...favorites, profileUrl];
      window.localStorage.setItem("myhealth_favorites", JSON.stringify(next));
      setIsFavorite(next.includes(profileUrl));
    } catch {
      window.localStorage.setItem("myhealth_favorites", JSON.stringify([profileUrl]));
      setIsFavorite(true);
    }
  };

  const handleShare = async () => {
    if (!profileUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({ title: name, url: profileUrl });
        return;
      } catch {
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(profileUrl);
      setShareStatus("copied");
      window.setTimeout(() => setShareStatus("idle"), 2000);
    } catch {
      setShareStatus("idle");
    }
  };
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="rounded-3xl bg-white p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-xl font-semibold text-primary">
            {initials}
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">{name}</h1>
            <p className="mt-1 text-sm text-slate-700">{specialty}</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <MapPin size={16} /> {location}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Experience: {typeof experienceMonths === "number" ? `${experienceMonths} months` : "Not listed"}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-slate-600 hover:bg-slate-200/70"
                aria-label="Add to favorites"
                onClick={toggleFavorite}
              >
                <Heart size={14} weight={isFavorite ? "fill" : "regular"} />
                {isFavorite ? "Favorited" : "Favorite"}
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-slate-600 hover:bg-slate-200/70"
                aria-label="Share"
                onClick={handleShare}
              >
                <ShareNetwork size={14} />
                {shareStatus === "copied" ? "Copied" : "Share"}
              </button>
              {profileUrl ? (
                <>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(profileUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-slate-600 hover:bg-slate-200/70"
                  >
                    <WhatsappLogo size={14} /> WhatsApp
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(profileUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-slate-600 hover:bg-slate-200/70"
                  >
                    <MessengerLogo size={14} /> Messenger
                  </a>
                </>
              ) : null}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 lg:min-w-[360px]">
          <div className="grid gap-4 md:grid-cols-[120px_1fr] md:items-center">
            <div className="border-b border-amber-100 pb-3 md:border-b-0 md:border-r md:pr-4">
              <p className="text-4xl font-semibold text-slate-900">
                {reviewCount > 0 ? rating.toFixed(2) : "0.00"}
              </p>
              <div className="mt-2 flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={`star-${index}`} size={14} weight={index < Math.round(rating) ? "fill" : "regular"} />
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-slate-600">
                {highlight ?? "No written reviews yet. Patient stories appear after verified visits."}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                {highlightAuthor ?? "Verified patient"}
                {highlightDate ? ` · ${formatDate(new Date(highlightDate))}` : ""}
              </p>
              <div className="mt-2">
                <Link href="#reviews" className="text-sm font-semibold text-slate-800 underline">
                  See all {reviewCount} reviews
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
