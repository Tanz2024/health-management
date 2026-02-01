"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, UserCircle } from "@phosphor-icons/react/dist/ssr";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { endpoints } from "@/lib/api/endpoints";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export default function LoginPage() {
  const [role, setRole] = useState<"patient" | "doctor">("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");
      const response = await fetch(`${API_BASE}${endpoints.authLogin}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = (await response.json()) as { ok: boolean; token?: string; user?: { role: string; name?: string }; message?: string };
      if (!response.ok || !data.ok || !data.token) {
        throw new Error(data.message ?? "Login failed.");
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
      } else if (resolvedRole === "ADMIN") {
        router.push("/admin");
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
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100/70 px-4 py-12">
      <div className="mx-auto flex max-w-xl items-center justify-center">
        <div className="w-full rounded-3xl border border-slate-200/70 bg-white/90 p-8 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.6)] backdrop-blur">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-slate-50 px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <UserCircle size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Secure access</p>
              <p className="text-sm text-slate-600">Sign in to continue</p>
            </div>
          </div>

          <div className="mt-6 inline-flex w-full rounded-full border border-slate-200 bg-white p-1 text-sm">
            <button
              type="button"
              className={`flex-1 rounded-full px-4 py-2 font-semibold transition ${role === "patient" ? "bg-primary text-white shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
              onClick={() => setRole("patient")}
            >
              Patient
            </button>
            <button
              type="button"
              className={`flex-1 rounded-full px-4 py-2 font-semibold transition ${role === "doctor" ? "bg-primary text-white shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
              onClick={() => setRole("doctor")}
            >
              Doctor
            </button>
          </div>

          <h1 className="mt-6 text-3xl font-semibold text-heading">
            {role === "patient" ? "Welcome back" : "Doctor access"}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {role === "patient"
              ? "Manage appointments, reports, and family care."
              : "Manage schedule, consultations, and patient records."}
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <Input
              placeholder="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <Input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <Button className="w-full" disabled={loading}>
              <span className="inline-flex items-center justify-center gap-2">
                {loading ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-white" />
                ) : null}
                {loading ? "Logging in..." : "Log in"}
              </span>
            </Button>
          </form>

          {error ? (
            <p className="mt-3 text-xs text-emergency">
              {error === "User not found" ? "Account not found. Would you like to create one?" : error}
            </p>
          ) : null}

          <div className="mt-6 flex items-center justify-between text-xs text-muted">
            <span>
              New here?{" "}
              <Link href="/register" className="font-semibold text-primary">
                Create account
              </Link>
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck size={12} /> Admin access: <Link href="/admin" className="underline">/admin</Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
