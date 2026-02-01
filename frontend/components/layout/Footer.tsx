import Link from "next/link";

const footerLinks = [
  {
    title: "Patients",
    items: [
      { label: "Find a doctor", href: "/doctors" },
      { label: "Symptom guide", href: "/symptoms" },
      { label: "Help center", href: "/help-center" },
      { label: "Family care", href: "/family-care" }
    ]
  },
  {
    title: "Doctors",
    items: [
      { label: "Join as doctor", href: "/join-doctor" },
      { label: "Manage schedule", href: "/doctor-schedule" },
      { label: "Telemedicine", href: "/telemedicine" }
    ]
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Clinics", href: "/clinics" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="bg-footer text-slate-200">
      <div className="section-shell section-pad grid gap-10 md:grid-cols-[1.2fr_2fr]">
        <div>
          <h3 className="text-xl font-semibold text-white">AmrMa</h3>
          <p className="mt-3 text-sm text-slate-300">
            A trusted healthcare marketplace helping patients in Dhaka book verified specialists and clinics.
          </p>
          <p className="mt-4 text-xs text-slate-400">
            Not a diagnosis tool. In emergencies call local services immediately.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-white">{group.title}</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="transition hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        Built with care for Bangladesh. (c) 2026 AmrMa.
      </div>
    </footer>
  );
}
