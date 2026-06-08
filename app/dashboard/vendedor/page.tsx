"use client";

import { useContactos, getNombreCompleto, getEstado, calcularScore, getEstadoColor, type Contacto } from "@/hooks/useContactos";

const metricsStatic = [
  { label: "Leads activos", value: null, icon: "👥", color: "#7c3aed", change: "Desde Supabase" },
  { label: "Citas hoy", value: 3, icon: "📅", color: "#059669", change: "Próxima: 2:00 PM" },
  { label: "Tareas vencidas", value: 2, icon: "⚠️", color: "#dc2626", change: "Requieren atención" },
  { label: "Leads calientes", value: null, icon: "🔥", color: "#f59e0b", change: "Estado: caliente" },
];


const leadsFallback = [
  { id: 1, nombre: "María González", empresa: "Constructora Nica S.A.", estado: "Caliente", score: 92, vehiculo: "Toyota Hilux 2024" },
  { id: 2, nombre: "Roberto Martínez", empresa: "Agro Export", estado: "En negociación", score: 78, vehiculo: "Ford Ranger XLT" },
  { id: 3, nombre: "Ana Pérez", empresa: "Personal", estado: "Caliente", score: 85, vehiculo: "Hyundai Tucson" },
  { id: 4, nombre: "Luis Hernández", empresa: "Distribuidora El Sol", estado: "Seguimiento", score: 65, vehiculo: "Kia Sportage" },
  { id: 5, nombre: "Carmen López", empresa: "Hotel Boutique MG", estado: "Nuevo", score: 54, vehiculo: "Toyota Land Cruiser" },
];

export default function VendedorDashboard() {
  const { contactos, loading, error } = useContactos();

  const fromSupabase = contactos.length > 0;
  const leadsCalientes = contactos.filter(c => {
    const e = (c.estado_lead ?? "").toLowerCase();
    return e.includes("caliente") || e.includes("hot") || e.includes("propuesta") || e.includes("reservo");
  }).length;

  const today = new Date().toLocaleDateString("es-NI", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  // Métricas dinámicas con datos reales
  const metrics = metricsStatic.map(m => ({
    ...m,
    value: m.value !== null ? m.value
      : m.label === "Leads activos" ? (fromSupabase ? contactos.length : 24)
      : m.label === "Leads calientes" ? (fromSupabase ? leadsCalientes : 7)
      : m.value,
    change: m.label === "Leads activos" && fromSupabase ? `${contactos.length} en Supabase`
      : m.label === "Leads calientes" && fromSupabase ? `${leadsCalientes} con estado caliente`
      : m.change,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Buenos días, Carlos 👋</h1>
        <p className="text-sm capitalize" style={{ color: "#a0a0c0" }}>{today}</p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-xl p-5 border"
            style={{ background: "rgba(15,15,42,0.8)", borderColor: "rgba(124,58,237,0.15)" }}>
            <div className="flex items-start justify-between mb-3">
              <span className="text-2xl">{m.icon}</span>
              <span className="text-2xl font-bold" style={{ color: m.color }}>
                {loading && m.label === "Leads activos" ? "…" : m.value}
              </span>
            </div>
            <p className="text-sm font-medium text-white">{m.label}</p>
            <p className="text-xs mt-1" style={{ color: "#a0a0c0" }}>{m.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Captain Agent */}
        <div className="lg:col-span-1 rounded-xl p-6 border"
          style={{ background: "rgba(124,58,237,0.08)", borderColor: "rgba(124,58,237,0.3)" }}>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">🤖</span>
            <h3 className="font-bold text-white">Captain Agent</h3>
            <span className="ml-auto text-xs px-2 py-0.5 rounded-full"
              style={{ background: "rgba(124,58,237,0.2)", color: "#a78bfa" }}>IA</span>
          </div>
          <p className="text-sm font-medium mb-3" style={{ color: "#a78bfa" }}>Resumen del día</p>
          <div className="space-y-3 text-sm" style={{ color: "#c4c4e0" }}>
            {fromSupabase ? (
              <>
                <p>📊 Tienes <strong className="text-white">{contactos.length} contactos</strong> cargados desde Supabase.</p>
                <p>🔥 <strong className="text-white">{leadsCalientes} leads calientes</strong> esperan tu atención hoy.</p>
                <p>📅 Tienes <strong className="text-white">3 citas</strong> programadas. La primera a las 10:00 AM.</p>
                <p>⚠️ <strong className="text-white">2 tareas vencidas</strong> necesitan tu atención antes del mediodía.</p>
              </>
            ) : (
              <>
                <p>🔥 <strong className="text-white">María González</strong> abrió tu propuesta 3 veces ayer.</p>
                <p>📅 Tienes <strong className="text-white">3 citas</strong> programadas. La primera a las 10:00 AM.</p>
                <p>⚠️ <strong className="text-white">2 tareas vencidas</strong> necesitan tu atención.</p>
                <p>💡 Tu tasa de cierre esta semana es <strong className="text-white">68%</strong>.</p>
              </>
            )}
          </div>
          <button className="mt-4 w-full py-2 rounded-lg text-sm font-medium transition-all hover:opacity-90"
            style={{ background: "rgba(124,58,237,0.3)", color: "#a78bfa" }}>
            Abrir Chat IA →
          </button>
        </div>

        {/* Leads priorizados */}
        <div className="lg:col-span-2 rounded-xl border overflow-hidden"
          style={{ background: "rgba(15,15,42,0.8)", borderColor: "rgba(124,58,237,0.15)" }}>
          <div className="px-6 py-4 border-b flex items-center justify-between"
            style={{ borderColor: "rgba(124,58,237,0.15)" }}>
            <h3 className="font-bold text-white">Leads priorizados</h3>
            <div className="flex items-center gap-2">
              {loading && (
                <span className="text-xs px-2 py-0.5 rounded-full animate-pulse"
                  style={{ background: "rgba(124,58,237,0.2)", color: "#a78bfa" }}>Cargando...</span>
              )}
              {fromSupabase && !loading && (
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(5,150,105,0.2)", color: "#34d399" }}>● Supabase</span>
              )}
              {!fromSupabase && !loading && (
                <span className="text-xs" style={{ color: "#a0a0c0" }}>Demo · Ejemplo</span>
              )}
            </div>
          </div>

          {error && (
            <div className="mx-4 mt-3 px-4 py-2 rounded-lg text-xs"
              style={{ background: "rgba(220,38,38,0.1)", color: "#f87171", border: "1px solid rgba(220,38,38,0.2)" }}>
              ⚠️ {error}
            </div>
          )}

          <div>
            {(fromSupabase ? contactos.slice(0, 5) : leadsFallback).map((lead) => {
              const esReal = fromSupabase;
              const nombre = esReal ? getNombreCompleto(lead as Parameters<typeof getNombreCompleto>[0]) : (lead as typeof leadsFallback[0]).nombre;
              const estado = esReal ? getEstado(lead as Parameters<typeof getEstado>[0]) : (lead as typeof leadsFallback[0]).estado;
              const score = esReal ? calcularScore(lead as Parameters<typeof calcularScore>[0]) : (lead as typeof leadsFallback[0]).score;
              const c = lead as Contacto;
              const subinfo = esReal
                ? [c.propietario_contacto, c.correo ?? c.telefono].filter(Boolean).join(" · ")
                : `${(lead as typeof leadsFallback[0]).empresa} · ${(lead as typeof leadsFallback[0]).vehiculo}`;
              const colorEstado = getEstadoColor(estado);

              return (
                <div key={lead.id}
                  className="px-6 py-4 flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer border-b"
                  style={{ borderColor: "rgba(124,58,237,0.08)" }}>
                  {/* Score */}
                  <div className="text-center w-12 flex-shrink-0">
                    <div className="text-lg font-bold"
                      style={{ color: score >= 80 ? "#f59e0b" : score >= 65 ? "#7c3aed" : "#6b7280" }}>
                      {score}
                    </div>
                    <div className="text-xs" style={{ color: "#a0a0c0" }}>score</div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{nombre}</p>
                    <p className="text-xs truncate" style={{ color: "#a0a0c0" }}>{subinfo || "—"}</p>
                  </div>

                  {/* Estado */}
                  <span className="text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0"
                    style={{ background: `${colorEstado}22`, color: colorEstado }}>
                    {estado}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="px-6 py-3">
            <button className="text-sm font-medium" style={{ color: "#7c3aed" }}>
              {fromSupabase ? `Ver todos los contactos (${contactos.length}) →` : "Ver todos los leads →"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
