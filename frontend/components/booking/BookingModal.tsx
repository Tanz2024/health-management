export default function BookingModal() {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-heading">Confirm booking</h3>
      <p className="mt-2 text-sm text-muted">
        Finalize your appointment details and receive confirmation by SMS.
      </p>
      <button className="primary-button mt-4 w-full">Confirm</button>
    </div>
  );
}
