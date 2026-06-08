import Link from "next/link";

const navItems = [
  { href: "/dashboard/gerente", icon: "📊", label: "Dashboard" },
  { href: "/dashboard/gerente/equipo", icon: "👥", label: "Equipo" },
  { href: "/dashboard/gerente/reportes", icon: "📈", label: "Reportes" },
  { href: "/dashboard/gerente/leads", icon: "🎯", label: "Leads" },
];

export default function GerenteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen" style={{ background: "#0a0a1a" }}>
      {/* Sidebar gerente */}
      <aside
        className="w-64 min-h-screen flex flex-col border-r"
        style={{ background: "#0f0f2a", borderColor: "rgba(124,58,237,0.2)" }}
      >
        <div className="p-6 border-b" style={{ borderColor: "rgba(124,58,237,0.2)" }}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: "#7c3aed" }}>
              👽
            </div>
            <span className="text-lg font-bold tracking-widest text-white">ALIENS AI</span>
          </div>
          <p className="text-xs mt-1" style={{ color: "#a0a0c0" }}>Grupo Terrabona · Gerente</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all"
              style={{ color: "#a0a0c0" }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t" style={{ borderColor: "rgba(124,58,237,0.2)" }}>
          <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm" style={{ color: "#a0a0c0" }}>
            <span>🚪</span>
            <span>Cerrar sesión</span>
          </Link>
        </div>
      </aside>

      <main className="flex-1 flex flex-col">
        <header
          className="flex items-center justify-between px-8 py-4 border-b"
          style={{ background: "rgba(15,15,42,0.8)", borderColor: "rgba(124,58,237,0.2)" }}
        >
          <div>
            <h2 className="text-white font-semibold">Diego Terrabona</h2>
            <p className="text-xs" style={{ color: "#a0a0c0" }}>Gerente de Ventas · Grupo Terrabona</p>
          </div>
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white"
            style={{ background: "#059669" }}
          >
            DT
          </div>
        </header>
        <div className="flex-1 p-8">{children}</div>
      </main>
    </div>
  );
}
