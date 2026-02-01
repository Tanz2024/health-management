export default function ReportCard({ title, date }: { title: string; date: string }) {
  return (
    <div className="card p-4">
      <h4 className="text-sm font-semibold text-heading">{title}</h4>
      <p className="mt-1 text-xs text-muted">Uploaded {date}</p>
    </div>
  );
}
