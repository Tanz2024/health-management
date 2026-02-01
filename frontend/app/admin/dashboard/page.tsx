export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-2xl font-semibold text-heading">Admin dashboard</h1>
        <p className="mt-2 text-sm text-muted">Verify doctors, monitor clinics, and manage support tickets.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-heading">Pending verifications</h2>
          <p className="mt-2 text-sm text-muted">No pending items yet.</p>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-heading">Flagged content</h2>
          <p className="mt-2 text-sm text-muted">No flagged content yet.</p>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-heading">Support tickets</h2>
          <p className="mt-2 text-sm text-muted">No open tickets yet.</p>
        </div>
      </div>
    </div>
  );
}
