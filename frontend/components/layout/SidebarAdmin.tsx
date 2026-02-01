const links = [
  "Dashboard",
  "Doctors",
  "Clinics",
  "Reports",
  "Reviews",
  "Users"
];

export default function SidebarAdmin() {
  return (
    <aside className="card h-full p-5">
      <h2 className="text-lg font-semibold text-heading">Admin</h2>
      <nav className="mt-4 space-y-2 text-sm text-slate-600">
        {links.map((link) => (
          <div key={link} className="rounded-xl px-3 py-2 hover:bg-slate-50">
            {link}
          </div>
        ))}
      </nav>
    </aside>
  );
}
