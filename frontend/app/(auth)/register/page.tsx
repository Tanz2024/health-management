"use client";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Link from "next/link";
import { useState } from "react";
import { Stethoscope, UserPlus } from "@phosphor-icons/react/dist/ssr";
import { endpoints } from "@/lib/api/endpoints";
import { useRouter } from "next/navigation";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export default function RegisterPage() {
  const [role, setRole] = useState<"patient" | "doctor">("patient");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bmdcNumber, setBmdcNumber] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [qualifications, setQualifications] = useState("");
  const [bio, setBio] = useState("");
  const [fee, setFee] = useState("");
  const [telemedicine, setTelemedicine] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");
      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters.");
      }
      if (password !== confirmPassword) {
        throw new Error("Passwords do not match.");
      }
      if (role === "doctor") {
        if (!bmdcNumber.trim() || !specialty.trim() || !qualifications.trim() || !fee.trim()) {
          throw new Error("Doctor registration requires BMDC number, specialty, qualifications, and fee.");
        }
      }
      const response = await fetch(`${API_BASE}${endpoints.authRegister}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          role,
          password,
          ...(role === "doctor"
            ? {
                bmdcNumber: bmdcNumber.trim(),
                specialty: specialty.trim(),
                qualifications: qualifications.trim(),
                bio: bio.trim() || undefined,
                fee: Number(fee),
                telemedicine
              }
            : {})
        })
      });
      const data = (await response.json()) as { ok: boolean; token?: string; user?: { role: string; name?: string }; message?: string };
      if (!response.ok || !data.ok || !data.token || !data.user) {
        throw new Error(data.message ?? "Registration failed.");
      }
      const rawRole = data.user?.role ?? (role === "doctor" ? "DOCTOR" : "PATIENT");
      const resolvedRole = rawRole.trim().toUpperCase();
      window.localStorage.setItem("myhealth_token", data.token);
      window.localStorage.setItem("myhealth_role", resolvedRole);
      if (data.user?.name) {
        window.localStorage.setItem("myhealth_name", data.user.name);
      }
      if (resolvedRole === "DOCTOR") {
        router.push("/doctor/dashboard");
      } else {
        router.push("/patient/dashboard");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card border border-slate-200/70 bg-white/90 p-6 shadow-card backdrop-blur">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-slate-50 px-4 py-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UserPlus size={20} />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Get started</p>
          <p className="text-sm text-slate-600">Create your AmrMa account</p>
        </div>
      </div>

      <div className="mt-6 inline-flex w-full rounded-full border border-slate-200 bg-white p-1 text-sm">
        <button
          type="button"
          className={`flex-1 rounded-full px-4 py-2 font-semibold transition ${role === "patient" ? "bg-primary text-white" : "text-slate-600 hover:text-slate-900"}`}
          onClick={() => setRole("patient")}
        >
          Patient
        </button>
        <button
          type="button"
          className={`flex-1 rounded-full px-4 py-2 font-semibold transition ${role === "doctor" ? "bg-primary text-white" : "text-slate-600 hover:text-slate-900"}`}
          onClick={() => setRole("doctor")}
        >
          Doctor
        </button>
      </div>

      <h1 className="mt-5 text-2xl font-semibold text-heading">
        {role === "patient" ? "Create your account" : "Join as a doctor"}
      </h1>
      <p className="mt-2 text-sm text-muted">
        {role === "patient"
          ? "Join to book appointments, manage reports, and coordinate family care."
          : "Doctor onboarding includes verification before listing publicly."}
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <Input placeholder="Full name" value={name} onChange={(event) => setName(event.target.value)} />
        <Input placeholder="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <Input placeholder="Phone" value={phone} onChange={(event) => setPhone(event.target.value)} />
        {role === "doctor" ? (
          <>
            <Input
              placeholder="BMDC registration number"
              value={bmdcNumber}
              onChange={(event) => setBmdcNumber(event.target.value)}
            />
            <Input
              placeholder="Specialty (e.g. Cardiology)"
              value={specialty}
              onChange={(event) => setSpecialty(event.target.value)}
            />
            <Input
              placeholder="Qualifications (e.g. MBBS, FCPS)"
              value={qualifications}
              onChange={(event) => setQualifications(event.target.value)}
            />
            <Input
              placeholder="Consultation fee"
              type="number"
              value={fee}
              onChange={(event) => setFee(event.target.value)}
            />
            <textarea
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              rows={3}
              placeholder="Short bio (optional)"
              value={bio}
              onChange={(event) => setBio(event.target.value)}
            />
            <label className="flex items-center gap-2 text-xs text-muted">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary/30"
                checked={telemedicine}
                onChange={(event) => setTelemedicine(event.target.checked)}
              />
              Available for telemedicine
            </label>
          </>
        ) : null}
        <Input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <Input
          placeholder="Confirm password"
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
        />
        <Button className="w-full" disabled={loading}>
          {loading ? "Creating account..." : role === "patient" ? "Continue" : "Continue as doctor"}
        </Button>
      </form>
      {error ? <p className="mt-3 text-xs text-emergency">{error}</p> : null}

      {role === "doctor" ? (
        <p className="mt-3 flex items-center gap-2 text-xs text-muted">
          <Stethoscope size={12} />
          Want full onboarding? Visit <Link href="/join-doctor" className="underline">Join as doctor</Link>.
        </p>
      ) : null}

      <p className="mt-5 text-xs text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary">
          Log in
        </Link>
      </p>
    </div>
  );
}
