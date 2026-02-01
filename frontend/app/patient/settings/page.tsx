"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { Camera, PencilSimple, UserCircle } from "@phosphor-icons/react/dist/ssr";

export default function PatientSettingsPage() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-2xl font-semibold text-heading">Settings</h1>
        <p className="mt-2 text-sm text-muted">Manage profile, privacy, and notification preferences.</p>
      </div>

      <div className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <UserCircle size={28} />
            </div>
            <div>
              <p className="text-sm font-semibold text-heading">Profile photo</p>
              <p className="text-xs text-muted">Upload a clear photo so doctors recognize you.</p>
            </div>
          </div>
          <button className="secondary-button">
            <span className="flex items-center gap-2">
              <Camera size={16} /> Upload photo
            </span>
          </button>
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-heading">Profile details</h2>
          <PencilSimple size={18} className="text-slate-400" />
        </div>
        <div className="mt-4 space-y-4">
          <Input placeholder="Full name" value={name} onChange={(event) => setName(event.target.value)} />
          <label className="block text-sm text-slate-600">
            Bio
            <textarea
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Share a short bio, allergies, or care preferences."
              rows={4}
              value={bio}
              onChange={(event) => setBio(event.target.value)}
            />
          </label>
          <Button className="w-full">Save changes</Button>
        </div>
      </div>
    </div>
  );
}
