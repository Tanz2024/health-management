"use client";

import Link from "next/link";
import ReportUpload from "@/components/reports/ReportUpload";
import EmptyState from "@/components/common/EmptyState";
import { useEffect, useState } from "react";
import {
  CalendarBlank,
  ClipboardText,
  ChatDots,
  MagnifyingGlass,
  Heartbeat,
  Pulse,
  BellRinging,
  FileArrowUp,
  ChartLineUp,
  UserCircle,
  Sun,
  MoonStars,
  Camera
} from "@phosphor-icons/react/dist/ssr";

export default function PatientDashboard() {
  const [patientName, setPatientName] = useState("Patient");
  const [greeting, setGreeting] = useState("Hello");
  const [GreetingIcon, setGreetingIcon] = useState(() => Sun);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    const name = window.localStorage.getItem("myhealth_name");
    if (name) {
      setPatientName(name.trim());
    }
    const storedPhoto = window.localStorage.getItem("myhealth_photo");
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
        window.localStorage.setItem("myhealth_photo", reader.result);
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
                {greeting}, {patientName}
              </h1>
              <p className="mt-2 type-body">Track your health, appointments, and care here.</p>
              <p className="mt-2 type-micro">Your data is encrypted and protected by verified care policies.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="panel-interactive flex flex-col justify-between p-6 lg:col-span-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Care progress</p>
            <p className="mt-3 text-lg font-semibold text-heading">0% completed</p>
            <p className="mt-2 text-sm text-muted">
              Complete your first survey and book a visit to start building history.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/symptoms" className="primary-button">
              Start survey
            </Link>
            <Link href="/patient/settings" className="secondary-button">
              Edit profile
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { title: "Book appointment", href: "/doctors", icon: CalendarBlank, tone: "bg-primary/10 text-primary" },
          { title: "Upload report", href: "/patient/reports", icon: FileArrowUp, tone: "bg-teal/10 text-teal" },
          { title: "Start consult", href: "/patient/messages", icon: ChatDots, tone: "bg-accent/10 text-accent" },
          { title: "Find doctor", href: "/doctors", icon: MagnifyingGlass, tone: "bg-slate-100 text-slate-600" }
        ].map((item) => (
          <Link key={item.title} href={item.href} className="panel-interactive group p-5">
            <div className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold ${item.tone}`}>
              <item.icon size={16} />
              {item.title}
            </div>
            <p className="mt-3 text-sm text-slate-600">Tap to continue</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <div className="panel-interactive p-6">
            <div className="flex items-center justify-between">
              <h2 className="type-title">Next appointment</h2>
              <CalendarBlank size={18} className="text-slate-500" />
            </div>
            <div className="mt-4">
              <EmptyState
                title="No upcoming appointments"
                description="Book a visit to see details here."
              />
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href="/doctors" className="primary-button">
                  Book now
                </Link>
                <button className="secondary-button">Set reminder</button>
              </div>
            </div>
          </div>

          <div className="panel-interactive p-6">
            <div className="flex items-center justify-between">
              <h2 className="type-title">Post-visit care timeline</h2>
              <Pulse size={18} className="text-slate-500" />
            </div>
            <p className="mt-2 text-sm text-muted">
              We will stack follow-ups, medicine reminders, and lab prompts here after each visit.
            </p>
            <div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-3">
              {[
                { title: "Day 1", text: "Medication schedule + care tips" },
                { title: "Day 7", text: "Outcome survey for resolution rate" },
                { title: "Day 14", text: "Follow-up slot reminder" }
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs text-muted">{item.title}</p>
                  <p className="mt-2 text-sm font-semibold text-heading">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-interactive p-6">
            <div className="flex items-center justify-between">
              <h2 className="type-title">Recent activity</h2>
              <Heartbeat size={18} className="text-slate-500" />
            </div>
            <div className="mt-4">
              <EmptyState
                title="No recent activity"
                description="Appointments, reports, and prescriptions appear here."
              />
            </div>
          </div>

          <div className="panel-interactive p-6">
            <div className="flex items-center justify-between">
              <h2 className="type-title">Your medical records</h2>
              <ClipboardText size={18} className="text-slate-500" />
            </div>
            <p className="mt-2 text-sm text-muted">
              Upload reports to share with your doctor before visits.
            </p>
            <div className="mt-4">
              <ReportUpload />
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="panel-interactive p-6">
            <div className="flex items-center justify-between">
              <h2 className="type-title">Health stats</h2>
              <ChartLineUp size={18} className="text-slate-500" />
            </div>
            <div className="mt-4 grid gap-3 text-sm text-slate-600">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-muted">Visits this year</p>
                <p className="mt-1 text-xl font-semibold text-heading">0</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-muted">Reports shared</p>
                <p className="mt-1 text-xl font-semibold text-heading">0</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-muted">Follow-ups due</p>
                <p className="mt-1 text-xl font-semibold text-heading">0</p>
              </div>
            </div>
          </div>

          <div className="panel-interactive p-6">
            <div className="flex items-center justify-between">
              <h2 className="type-title">Reminders</h2>
              <BellRinging size={18} className="text-slate-500" />
            </div>
            <div className="mt-4">
              <EmptyState
                title="No reminders yet"
                description="We will surface follow-ups and medicines here."
              />
            </div>
          </div>

          <div className="panel-interactive p-6">
            <div className="flex items-center justify-between">
              <h2 className="type-title">Saved doctors</h2>
              <Heartbeat size={18} className="text-slate-500" />
            </div>
            <p className="mt-2 text-sm text-muted">Save doctors to book quickly later.</p>
            <div className="mt-4">
              <Link href="/doctors" className="secondary-button">
                Explore doctors
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
