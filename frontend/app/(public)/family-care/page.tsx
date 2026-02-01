import {
  Baby,
  BellRinging,
  CalendarCheck,
  ClipboardText,
  Heartbeat,
  UsersThree
} from "@phosphor-icons/react/dist/ssr";

const featureBlocks = [
  {
    title: "Multiple family profiles",
    text: "Keep separate profiles for parents, children, and dependents under one account.",
    icon: UsersThree
  },
  {
    title: "Elderly care mode",
    text: "Simplified views, bigger text options, and caregiver access for seniors.",
    icon: Heartbeat
  },
  {
    title: "Child health timeline",
    text: "Track growth notes, pediatric visits, and milestones in one place.",
    icon: Baby
  },
  {
    title: "Shared reports",
    text: "Upload lab results once and share with all treating doctors.",
    icon: ClipboardText
  },
  {
    title: "Reminders and follow-ups",
    text: "Vaccination reminders, refill alerts, and post-visit check-ins.",
    icon: BellRinging
  },
  {
    title: "Chronic care tracking",
    text: "Keep long-term history for diabetes, hypertension, asthma, and more.",
    icon: CalendarCheck
  }
];

export default function FamilyCarePage() {
  return (
    <div className="section-pad bg-background">
      <div className="section-shell space-y-6">
        <div className="card p-6 md:p-8">
          <h1 className="text-3xl font-semibold text-heading">Family & care continuity</h1>
          <p className="mt-3 text-sm text-muted">
            AmrMa is built for households in Dhaka who manage care for parents, children, and loved ones.
            One account, shared history, and long-term follow-ups.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {featureBlocks.map((feature) => (
            <div key={feature.title} className="card p-6">
              <div className="flex items-center gap-2 text-primary">
                <feature.icon size={20} />
                <h2 className="text-lg font-semibold text-heading">{feature.title}</h2>
              </div>
              <p className="mt-2 text-sm text-muted">{feature.text}</p>
            </div>
          ))}
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-semibold text-heading">Why it matters</h2>
          <p className="mt-2 text-sm text-muted">
            Families can coordinate care across multiple doctors without losing context.
            Doctors see complete history, and patients get consistent follow-ups that improve outcomes.
          </p>
        </div>
      </div>
    </div>
  );
}
