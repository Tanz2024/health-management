const growthFeatures = [
  {
    title: "Health streaks",
    text: "Encourage consistent care with streaks for checkups, follow-ups, and preventive visits."
  },
  {
    title: "Appointment reminders",
    text: "Smart reminders via SMS or app prompts to reduce missed visits."
  },
  {
    title: "Follow-up reminders",
    text: "Automated post-visit nudges for recovery, tests, and re-check appointments."
  },
  {
    title: "Medicine reminders",
    text: "Personalized medication schedules with refill alerts and adherence prompts."
  },
  {
    title: "Progress check-ins",
    text: "Lightweight check-ins to track symptoms and outcomes between visits."
  },
  {
    title: "Async doctor messaging",
    text: "Time-boxed messaging windows so patients can follow up without booking again."
  },
  {
    title: "Care timeline",
    text: "A longitudinal view of appointments, notes, reminders, and outcomes."
  },
  {
    title: "Doctor loyalty badges",
    text: "Reward continuity with the same specialist for better care history."
  },
  {
    title: "Patient milestones",
    text: "Celebrate key moments like annual checkups, post-treatment milestones, and recovery goals."
  },
  {
    title: "Seasonal care prompts",
    text: "Timely nudges for flu season, allergy care, dengue awareness, and heatwave guidance."
  }
];

export default function GrowthRetentionPage() {
  return (
    <div className="section-pad bg-background">
      <div className="section-shell space-y-6">
        <div className="card p-6 md:p-8">
          <h1 className="text-3xl font-semibold text-heading">Growth & retention systems</h1>
          <p className="mt-3 text-sm text-muted">
            Designed to keep patients engaged in long-term care, not just one-off bookings.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {growthFeatures.map((feature) => (
            <div key={feature.title} className="card p-6">
              <h2 className="text-lg font-semibold text-heading">{feature.title}</h2>
              <p className="mt-2 text-sm text-muted">{feature.text}</p>
            </div>
          ))}
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-semibold text-heading">Why it matters</h2>
          <p className="mt-2 text-sm text-muted">
            These systems improve follow-up rates, reduce no-shows, and help doctors build stronger patient
            relationships over time.
          </p>
        </div>
      </div>
    </div>
  );
}
