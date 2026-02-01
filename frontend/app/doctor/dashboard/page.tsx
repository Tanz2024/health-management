"use client";

import { useEffect, useState } from "react";
import EmptyState from "@/components/common/EmptyState";
import {
  BellRinging,
  CalendarBlank,
  ChartLineUp,
  ClipboardText,
  Heartbeat,
  MoonStars,
  Sun,
  UserCircle,
  Camera
} from "@phosphor-icons/react/dist/ssr";

export default function DoctorDashboard() {
  const [doctorName, setDoctorName] = useState("Doctor");
  const [greeting, setGreeting] = useState("Hello");
  const [GreetingIcon, setGreetingIcon] = useState(() => Sun);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    const name = window.localStorage.getItem("myhealth_name");
    if (name) {
      const trimmed = name.trim();
      const normalized = trimmed.toLowerCase();
      setDoctorName(
        normalized.startsWith("dr ") || normalized.startsWith("dr.")
          ? trimmed
          : `Dr. ${trimmed}`
      );
    }
    const storedPhoto = window.localStorage.getItem("myhealth_doctor_photo");
    if (storedPhoto) {
      setPhotoUrl(storedPhoto);
    }
    const now = new Date();
    const hour = Number(
      new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        hour12: false,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
      }).format(now)
    );
    if (hour >= 5 && hour < 12) {
      setGreeting("Good morning");
      setGreetingIcon(() => Sun);
    } else if (hour >= 12 && hour < 18) {
      setGreeting("Good afternoon");
      setGreetingIcon(() => Sun);
    } else {
      setGreeting("Good evening");
      setGreetingIcon(() => MoonStars);
    }
  }, []);

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        window.localStorage.setItem("myhealth_doctor_photo", reader.result);
        setPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8">
      <div className="panel-interactive p-6 lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14">
              <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-primary/10 text-primary">
                {photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photoUrl} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  <UserCircle size={28} />
                )}
              </div>
              <label className="absolute -bottom-2 -right-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm">
                <Camera size={14} />
                <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
              </label>
            </div>
            <div>
              <p className="type-label">Dashboard</p>
              <h1 className="mt-2 flex items-center gap-2 type-display">
                <GreetingIcon size={20} className="text-primary" />
                {greeting}, {doctorName}
              </h1>
              <p className="mt-2 type-body">
                Track today’s appointments, urgent alerts, and performance at a glance.
              </p>
              <p className="mt-2 type-micro">
                All patient records are stored securely with verified access controls.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="panel-interactive p-6 lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="type-title">Today’s snapshot</h2>
            <Heartbeat size={18} className="text-slate-500" />
          </div>
          <p className="mt-2 text-sm text-muted">
            The Dashboard is your command center, highlighting today’s appointments, alerts, and performance.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { label: "Appointments today", value: "0" },
              { label: "Unread messages", value: "0" },
              { label: "Urgent alerts", value: "0" },
              { label: "Critical labs", value: "0" }
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-muted">{item.label}</p>
                <p className="mt-2 text-2xl font-semibold text-heading">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-interactive p-6 lg:col-span-4">
          <div className="flex items-center justify-between">
            <h2 className="type-title">Reputation</h2>
            <ChartLineUp size={18} className="text-slate-500" />
          </div>
          <p className="mt-2 text-body">
            Reputation score, ranking, and recent achievements appear here to keep motivation high.
          </p>
          <div className="mt-4">
            <EmptyState
              title="No reputation data yet"
              description="Complete appointments to unlock rankings and badges."
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="panel-interactive p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="type-title">Schedule</h2>
            <CalendarBlank size={18} className="text-slate-500" />
          </div>
          <p className="mt-2 text-sm text-muted">
            Calendar-based availability with rescheduling, time-off blocks, and color-coded appointments.
          </p>
        </div>

        <div className="panel-interactive p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="type-title">Consultations</h2>
            <ClipboardText size={18} className="text-slate-500" />
          </div>
          <p className="mt-2 text-sm text-muted">
            Filterable list of ongoing, completed, upcoming, and follow-up sessions with quick actions.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="panel-interactive p-6 lg:col-span-6">
          <h2 className="type-title">Patients</h2>
          <p className="mt-2 text-sm text-muted">
            A structured directory with histories, diagnoses, reports, and clinical notes for each patient.
          </p>
        </div>
        <div className="panel-interactive p-6 lg:col-span-6">
          <h2 className="type-title">Reports</h2>
          <p className="mt-2 text-sm text-muted">
            Secure medical documents with previews, annotations, downloads, and smart search.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="panel-interactive p-6 lg:col-span-6">
          <h2 className="type-title">Prescriptions</h2>
          <p className="mt-2 text-sm text-muted">
            Active and past prescriptions with dosage details, refill requests, and pharmacy sync status.
          </p>
        </div>
        <div className="panel-interactive p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="type-title">Achievements</h2>
            <BellRinging size={18} className="text-slate-500" />
          </div>
          <p className="mt-2 text-sm text-muted">
            Badges and milestones based on accuracy, satisfaction, consistency, and response time.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="panel-interactive p-6 lg:col-span-6">
          <h2 className="type-title">Reviews</h2>
          <p className="mt-2 text-sm text-muted">
            Patient feedback with ratings, sentiment trends, and response tools for professional replies.
          </p>
        </div>
        <div className="card p-6 lg:col-span-6 shadow-sm transition hover:shadow-md">
          <h2 className="type-title">Rankings</h2>
          <p className="mt-2 text-sm text-muted">
            See your percentile and peer rankings across specialty and location with trend history.
          </p>
        </div>
      </div>
    </div>
  );
}
