export default function HelpCenterPage() {
  return (
    <div className="section-pad bg-background">
      <div className="section-shell space-y-6">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-heading">Help center</h1>
          <p className="mt-2 text-sm text-muted">FAQs, booking support, and patient safety guidance.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-heading">Booking help</h2>
            <p className="mt-2 text-sm text-muted">Manage appointments, reschedules, and confirmations.</p>
          </div>
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-heading">Support</h2>
            <p className="mt-2 text-sm text-muted">Email: support@amrma.com | Phone: 09678-333-444</p>
          </div>
        </div>
      </div>
    </div>
  );
}
