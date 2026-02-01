const filters = [
  { title: "Specialty", options: ["Cardiology", "Dermatology", "Neurology", "Orthopedics"] },
  { title: "Area", options: ["Gulshan", "Dhanmondi", "Uttara", "Banani"] },
  { title: "Fee range", options: ["Under BDT 800", "BDT 800 - BDT 1500", "Above BDT 1500"] },
  { title: "Availability", options: ["Today", "Next 3 days", "Weekend"] },
  { title: "Gender", options: ["Female", "Male"] },
  { title: "Language", options: ["Bangla", "English"] },
  { title: "Hospital", options: ["United Hospital", "Labaid", "Ibn Sina"] },
  { title: "Telemedicine", options: ["Video consultation"] }
];

export default function DoctorFilters() {
  return (
    <div className="card space-y-6 p-5">
      <div>
        <h3 className="text-lg font-semibold text-heading">Filters</h3>
        <p className="text-sm text-muted">Refine by location, fee, and availability.</p>
      </div>
      {filters.map((filter) => (
        <div key={filter.title} className="space-y-2">
          <h4 className="text-sm font-semibold text-heading">{filter.title}</h4>
          <div className="space-y-2 text-sm text-slate-600">
            {filter.options.map((option) => (
              <label key={option} className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300" />
                {option}
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
