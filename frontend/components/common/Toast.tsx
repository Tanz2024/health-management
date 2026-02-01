export default function Toast({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-soft">
      {message}
    </div>
  );
}
