export default function DoctorSchedulePage() {
  return (
    <div className="section-pad bg-background">
      <div className="section-shell space-y-6">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-heading">Manage schedule</h1>
          <p className="mt-2 text-sm text-muted">
            Set chamber hours, telemedicine availability, and vacation blocks.
          </p>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-heading">Doctor tools</h2>
          <p className="mt-2 text-sm text-muted">Log in to update your live schedule.</p>
        </div>
      </div>
    </div>
  );
}
