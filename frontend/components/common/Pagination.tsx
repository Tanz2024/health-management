export default function Pagination() {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
      <span>Showing 1-8 of 120 doctors</span>
      <div className="flex items-center gap-2">
        <button className="rounded-full border border-slate-200 px-3 py-1 text-slate-600">Prev</button>
        <button className="rounded-full border border-slate-200 px-3 py-1 text-slate-600">Next</button>
      </div>
    </div>
  );
}
