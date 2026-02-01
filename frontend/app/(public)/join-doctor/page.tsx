export default function JoinDoctorPage() {
  return (
    <div className="section-pad bg-background">
      <div className="section-shell space-y-6">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-heading">Join as doctor</h1>
          <p className="mt-2 text-sm text-muted">
            Submit credentials, set your chambers, and start receiving verified bookings.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-heading">Get verified</h2>
            <p className="mt-2 text-sm text-muted">BMDC verification and clinic documents required.</p>
          </div>
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-heading">Apply</h2>
            <p className="mt-2 text-sm text-muted">Email doctors@amrma.com to start onboarding.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
