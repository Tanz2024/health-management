export default function MessagesPage() {
  return (
    <div className="card p-6">
      <h1 className="text-2xl font-semibold text-heading">Messages</h1>
      <p className="mt-2 text-sm text-muted">Chat with your doctor during telemedicine sessions.</p>
      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
        <p className="font-semibold text-heading">Response-time SLA</p>
        <p className="mt-2">Typical response target: under 15 minutes.</p>
        <p className="mt-1 text-xs text-muted">Peak hours may take up to 30 minutes.</p>
      </div>
    </div>
  );
}
