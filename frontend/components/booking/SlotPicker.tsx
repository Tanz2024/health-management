const days = ["Today", "Tomorrow", "Fri", "Sat", "Sun"];

export default function SlotPicker() {
  return (
    <div className="card p-6">
      <h4 className="text-sm font-semibold text-heading">Select day</h4>
      <div className="mt-3 flex flex-wrap gap-2">
        {days.map((day) => (
          <button key={day} className="rounded-full border border-slate-200 px-3 py-2 text-xs text-slate-600">
            {day}
          </button>
        ))}
      </div>
    </div>
  );
}
