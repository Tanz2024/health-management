const steps = [
  {
    title: "Step 1",
    text: "Select symptoms or body area to guide specialist matching."
  },
  {
    title: "Step 2",
    text: "Answer a few safe questions to narrow down options."
  },
  {
    title: "Step 3",
    text: "Review recommended specialists and book a slot."
  }
];

export default function SymptomsPage() {
  return (
    <div className="section-pad bg-background">
      <div className="section-shell space-y-6">
        <div className="card p-6">
          <h1 className="text-2xl font-semibold text-heading">Find the right specialist</h1>
          <p className="mt-2 text-sm text-muted">
            This wizard helps match symptoms to specialists. It does not provide a diagnosis. If symptoms are
            severe, seek emergency care.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.title} className="card p-6">
              <h2 className="text-lg font-semibold text-heading">{step.title}</h2>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
            </div>
          ))}
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-heading">Start the guide</h2>
          <p className="mt-2 text-sm text-muted">Choose an area to begin.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Chest",
              "Head",
              "Skin",
              "Digestive",
              "Joint pain",
              "Mental health"
            ].map((tag) => (
              <button key={tag} className="secondary-button text-xs">
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
