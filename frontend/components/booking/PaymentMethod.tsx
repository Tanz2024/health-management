const methods = ["bKash", "Nagad", "Cash at chamber", "Card"];

export default function PaymentMethod() {
  return (
    <div className="card p-6">
      <h4 className="text-sm font-semibold text-heading">Payment method</h4>
      <div className="mt-3 grid gap-2">
        {methods.map((method) => (
          <label key={method} className="flex items-center gap-2 text-sm text-slate-600">
            <input type="radio" name="payment" className="h-4 w-4" />
            {method}
          </label>
        ))}
      </div>
    </div>
  );
}
