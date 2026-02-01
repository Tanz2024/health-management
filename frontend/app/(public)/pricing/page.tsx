export default function PricingPage() {
  return (
    <div className="section-pad bg-background">
      <div className="section-shell space-y-6">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-heading">Transparent pricing</h1>
          <p className="mt-2 text-sm text-muted">No hidden fees. Pay only the consultation fee listed by doctors.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "In-person", price: "BDT 800 - BDT 2000", note: "Pay at chamber" },
            { title: "Video consult", price: "BDT 600 - BDT 1500", note: "Secure payment" },
            { title: "Follow-up", price: "Often free", note: "Depends on doctor" }
          ].map((item) => (
            <div key={item.title} className="card p-6">
              <h2 className="text-lg font-semibold text-heading">{item.title}</h2>
              <p className="mt-2 text-sm text-muted">{item.price}</p>
              <p className="mt-2 text-xs text-slate-500">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
