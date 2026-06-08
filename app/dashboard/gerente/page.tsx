const teamMetrics = [
  { label: "Total leads equipo", value: 127, icon: "👥", color: "#7c3aed", sub: "+12 esta semana" },
  { label: "Cierres del mes", value: 18, icon: "🏆", color: "#059669", sub: "Meta: 25" },
  { label: "Tasa de cierre", value: "72%", icon: "📈", color: "#3b82f6", sub: "+5% vs mes anterior" },
  { label: "Revenue MTD", value: "$2.4M", icon: "💰", color: "#f59e0b", sub: "Meta: $3.2M" },
];

const vendedores = [
  { nombre: "Carlos Rodríguez", leads: 24, cierres: 5, tasa: "68%", meta: 75, estado: "En meta" },
  { nombre: "Sofía Castillo", leads: 31, cierres: 8, tasa: "81%", meta: 95, estado: "Superando" },
  { nombre: "Marcos Vega", leads: 19, cierres: 2, tasa: "42%", meta: 40, estado: "En riesgo" },
  { nombre: "Laura Méndez", leads: 28, cierres: 6, tasa: "75%", meta: 82, estado: "En meta" },
  { nombre: "Andrés Ríos", leads: 25, cierres: 3, tasa: "55%", meta: 55, estado: "En riesgo" },
];

const estadoVendedor: Record<string, string> = {
  "Superando": "#059669",
  "En meta": "#3b82f6",
  "En riesgo": "#dc2626",
};

const pipeline = [
  { etapa: "Nuevo", cantidad: 38, valor: "$850K" },
  { etapa: "Calificando", cantidad: 29, valor: "$1.2M" },
  { etapa: "Propuesta", cantidad: 18, valor: "$980K" },
  { etapa: "Negociando", cantidad: 11, valor: "$620K" },
  { etapa: "Cierre", cantidad: 6, valor: "$380K" },
];

export default function GerenteDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard Gerencial 📊</h1>
        <p className="text-sm" style={{ color: "#a0a0c0" }}>Grupo Terrabona · Junio 2026</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {teamMetrics.map((m) => (
          <div
            key={m.label}
            className="rounded-xl p-5 border"
            style={{ background: "rgba(15,15,42,0.8)", borderColor: "rgba(124,58,237,0.15)" }}
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-2xl">{m.icon}</span>
              <span className="text-2xl font-bold" style={{ color: m.color }}>{m.value}</span>
            </div>
            <p className="text-sm font-medium text-white">{m.label}</p>
            <p className="text-xs mt-1" style={{ color: "#a0a0c0" }}>{m.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tabla vendedores */}
        <div
          className="lg:col-span-2 rounded-xl border overflow-hidden"
          style={{ background: "rgba(15,15,42,0.8)", borderColor: "rgba(124,58,237,0.15)" }}
        >
          <div className="px-6 py-4 border-b" style={{ borderColor: "rgba(124,58,237,0.15)" }}>
            <h3 className="font-bold text-white">Rendimiento del equipo</h3>
          </div>
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(124,58,237,0.1)" }}>
                {["Vendedor", "Leads", "Cierres", "Tasa", "% Meta", "Estado"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide"
                    style={{ color: "#a0a0c0" }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {vendedores.map((v) => (
                <tr
                  key={v.nombre}
                  className="hover:bg-white/5 transition-colors"
                  style={{ borderBottom: "1px solid rgba(124,58,237,0.05)" }}
                >
                  <td className="px-4 py-3 text-sm text-white font-medium">{v.nombre}</td>
                  <td className="px-4 py-3 text-sm" style={{ color: "#a0a0c0" }}>{v.leads}</td>
                  <td className="px-4 py-3 text-sm" style={{ color: "#a0a0c0" }}>{v.cierres}</td>
                  <td className="px-4 py-3 text-sm text-white">{v.tasa}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
                        <div
                          className="h-1.5 rounded-full"
                          style={{
                            width: v.meta + "%",
                            background: v.meta >= 80 ? "#059669" : v.meta >= 55 ? "#7c3aed" : "#dc2626",
                          }}
                        />
                      </div>
                      <span className="text-xs" style={{ color: "#a0a0c0" }}>{v.meta}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{
                        background: `${estadoVendedor[v.estado]}22`,
                        color: estadoVendedor[v.estado],
                      }}
                    >
                      {v.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pipeline */}
        <div
          className="rounded-xl border"
          style={{ background: "rgba(15,15,42,0.8)", borderColor: "rgba(124,58,237,0.15)" }}
        >
          <div className="px-6 py-4 border-b" style={{ borderColor: "rgba(124,58,237,0.15)" }}>
            <h3 className="font-bold text-white">Pipeline de ventas</h3>
          </div>
          <div className="p-6 space-y-4">
            {pipeline.map((p, i) => (
              <div key={p.etapa}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-white">{p.etapa}</span>
                  <span className="text-xs" style={{ color: "#a0a0c0" }}>
                    {p.cantidad} · {p.valor}
                  </span>
                </div>
                <div className="h-2 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: ((pipeline.length - i) / pipeline.length) * 100 + "%",
                      background: `rgba(124,58,237,${0.4 + i * 0.12})`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Captain Agent gerente */}
          <div
            className="mx-4 mb-4 p-4 rounded-lg"
            style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.25)" }}
          >
            <p className="text-xs font-semibold mb-2" style={{ color: "#a78bfa" }}>🤖 Captain Agent</p>
            <p className="text-xs" style={{ color: "#c4c4e0" }}>
              Sofía Castillo lidera el equipo con 81% de cierre. Considera asignarle los leads de
              mayor valor esta semana para maximizar el revenue.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
