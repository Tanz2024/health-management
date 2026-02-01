const slots = ["09:30 AM", "11:00 AM", "02:00 PM", "04:30 PM", "07:00 PM"];

export default function AvailabilityPicker() {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-heading">Pick a slot</h3>
      <p className="mt-1 text-sm text-muted">Choose in-person or video and confirm a time.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {slots.map((slot) => (
          <button
            key={slot}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-600 transition hover:border-primary hover:text-primary"
          >
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
}
