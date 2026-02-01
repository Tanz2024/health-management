export default function TelemedicinePage() {
  return (
    <div className="section-pad bg-background">
      <div className="section-shell space-y-6">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-heading">Telemedicine</h1>
          <p className="mt-2 text-sm text-muted">
            Secure video consults with verified specialists, plus digital prescriptions and follow-ups.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-heading">How it works</h2>
            <p className="mt-2 text-sm text-muted">Choose video, pay online, and join the consult on time.</p>
          </div>
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-heading">Safety</h2>
            <p className="mt-2 text-sm text-muted">Not for emergencies. Call local services for urgent care.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
