export default function ContactPage() {
  return (
    <div className="section-pad bg-background">
      <div className="section-shell space-y-6">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-heading">Contact us</h1>
          <p className="mt-2 text-sm text-muted">Support and clinic onboarding in one place.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-heading">Support</h2>
            <p className="mt-2 text-sm text-muted">Email: support@myhealth.com</p>
            <p className="mt-1 text-sm text-muted">Phone: 09678-333-444</p>
          </div>
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-heading">Clinic onboarding</h2>
            <p className="mt-2 text-sm text-muted">Email: partners@myhealth.com</p>
            <p className="mt-1 text-sm text-muted">Phone: 09678-555-666</p>
          </div>
        </div>
      </div>
    </div>
  );
}
