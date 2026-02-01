export default function AboutPage() {
  return (
    <div className="section-pad bg-background">
      <div className="section-shell space-y-6">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-heading">About AmrMa</h1>
          <p className="mt-2 text-sm text-muted">
            We help patients in Bangladesh access trusted care with transparent booking, verified doctors, and
            secure telemedicine.
          </p>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-heading">Platform scope</h2>
          <p className="mt-2 text-sm text-muted">
            Built for long-term care, not just one-off appointments.
          </p>
          <ul className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
            <li>Doctor discovery and verified reviews</li>
            <li>Telemedicine and in-person booking</li>
            <li>Patient, doctor, and admin portals</li>
            <li>Clinic directory and verification</li>
            <li>
              Family & care continuity: multi-profile households, elderly mode, child health tracking, chronic care
              follow-ups, reminders, and shared medical history.
            </li>
            <li>
              Growth & retention systems: health streaks, appointment reminders, doctor loyalty badges, patient
              milestones, seasonal care prompts, follow-up and medicine reminders, progress check-ins, async doctor
              messaging windows, and care timelines.
            </li>
          </ul>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-heading">Our promise</h2>
            <p className="mt-2 text-sm text-muted">
              Safety-first guidance, verified credentials, and clear patient protections.
            </p>
          </div>
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-heading">Our reach</h2>
            <p className="mt-2 text-sm text-muted">Clinics across Dhaka with growing telemedicine support.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
