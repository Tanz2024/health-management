export default function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center">
      <h3 className="type-title">{title}</h3>
      <p className="mt-2 type-body">{description}</p>
      <p className="mt-2 type-micro">
        We will surface updates here as soon as activity is available.
      </p>
    </div>
  );
}
