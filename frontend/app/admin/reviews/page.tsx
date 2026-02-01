import { ChatDots, ShieldWarning } from "@phosphor-icons/react/dist/ssr";

export default function AdminReviewsPage() {
  return (
    <div className="card p-6">
      <h1 className="text-2xl font-semibold text-heading">Reviews moderation</h1>
      <p className="mt-2 text-sm text-muted">Only verified appointments can submit reviews.</p>
      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <ShieldWarning size={16} />
          Moderate abusive content, flag medical misinformation, and investigate suspicious review patterns.
        </p>
        <p className="flex items-center gap-2">
          <ChatDots size={16} />
          Doctors can reply politely to reviews and report unfair or irrelevant feedback.
        </p>
      </div>
    </div>
  );
}
