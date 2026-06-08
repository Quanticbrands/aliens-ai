"use client";

import { useState, useMemo } from "react";
import { useContactos, getNombreCompleto, getEstado, calcularScore, getEstadoColor, type Contacto } from "@/hooks/useContactos";

// ─── Lead Detail Modal ──────────────────────────────────────────────────────

function LeadModal({ lead, onClose }: { lead: Contacto; onClose: () => void }) {
  const nombre = getNombreCompleto(lead);
  const estado = getEstado(lead);
  const score = calcularScore(lead);
  const color = getEstadoColor(estado);

  const campos = [
    { label: "Correo", value: lead.correo },
    { label: "Teléfono", value: lead.telefono },
    { label: "Vendedor asignado", value: lead.propietario_contacto },
    { label: "Etapa ciclo vida", value: lead.etapa_ciclo_vida },
    { label: "Fuente", value: lead.fuente_registro },
    { label: "Ciudad", value: lead.ciudad_ip },
    { label: "País", value: lead.pais_ip },
    { label: "Rango inversión", value: lead.rango_inversion },
    { label: "Actividades de ventas", value: lead.num_actividades_ventas },
    { label: "Páginas vistas", value: lead.num_visualizaciones_pagina },
    { label: "Fecha creación", value: lead.fecha_creacion ? new Date(lead.fecha_creacion).toLocaleDateString("es-NI") : null },
    { label: "Última interacción", value: lead.fecha_ultima_interaccion ? new Date(lead.fecha_ultima_interaccion).toLocaleDateString("es-NI") : null },
  ].filter(c => c.value != null && c.value !== "");

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 50,
      background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#0f0f2a", border: "1px solid rgba(124,58,237,0.3)",
        borderRadius: 20, width: "100%", maxWidth: 520,
        maxHeight: "85vh", overflowY: "auto",
      }}>
        {/* Header modal */}
        <div style={{
          padding: "24px 24px 20px",
          borderBottom: "1px solid rgba(124,58,237,0.15)",
          display: "flex", alignItems: "flex-start", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{
              width: 52, height: 52, borderRadius: "50%",
              background: "rgba(124,58,237,0.2)",
              border: "2px solid rgba(124,58,237,0.4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, color: "#fff", fontWeight: 700,
            }}>
              {nombre.charAt(0).toUpperCase()}
            </div>
            <div>
              <p style={{ color: "#fff", fontWeight: 700, fontSize: 17, margin: 0 }}>{nombre}</p>
              <p style={{ color: "#a0a0c0", fontSize: 12, margin: "4px 0 8px" }}>
                {lead.hubspot_id ? `HubSpot ID: ${lead.hubspot_id}` : ""}
              </p>
              <span style={{
                padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600,
                background: `${color}22`, color,
              }}>{estado}</span>
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{
              fontSize: 28, fontWeight: 800,
              color: score >= 75 ? "#f59e0b" : score >= 55 ? "#7c3aed" : "#6b7280",
            }}>{score}</div>
            <div style={{ fontSize: 11, color: "#a0a0c0" }}>score</div>
          </div>
        </div>

        {/* Score bar */}
        <div style={{ padding: "14px 24px", borderBottom: "1px solid rgba(124,58,237,0.1)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 12, color: "#a0a0c0" }}>Probabilidad de cierre</span>
            <span style={{ fontSize: 12, color: "#fff" }}>{score}%</span>
          </div>
          <div style={{ height: 6, borderRadius: 999, background: "rgba(255,255,255,0.08)" }}>
            <div style={{
              height: 6, borderRadius: 999, width: `${score}%`,
              background: score >= 75 ? "#f59e0b" : score >= 55 ? "#7c3aed" : "#6b7280",
              transition: "width 0.5s",
            }} />
          </div>
        </div>

        {/* Campos */}
        <div style={{ padding: 24 }}>
          <p style={{ color: "#a78bfa", fontSize: 12, fontWeight: 600, marginBottom: 14, letterSpacing: 1 }}>
            INFORMACIÓN DEL CONTACTO
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {campos.map(c => (
              <div key={c.label} style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(124,58,237,0.1)",
                borderRadius: 10, padding: "10px 14px",
              }}>
                <p style={{ color: "#a0a0c0", fontSize: 11, margin: "0 0 3px" }}>{c.label}</p>
                <p style={{ color: "#fff", fontSize: 13, margin: 0, wordBreak: "break-word" }}>
                  {String(c.value)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Acciones */}
        <div style={{
          padding: "16px 24px 24px",
          display: "flex", gap: 10,
          borderTop: "1px solid rgba(124,58,237,0.1)",
        }}>
          {lead.correo && (
            <a href={`mailto:${lead.correo}`} style={{
              flex: 1, padding: "10px", borderRadius: 10, textAlign: "center",
              background: "rgba(124,58,237,0.15)", color: "#a78bfa",
              textDecoration: "none", fontSize: 13, fontWeight: 600,
              border: "1px solid rgba(124,58,237,0.3)",
            }}>✉️ Enviar correo</a>
          )}
          {lead.telefono && (
            <a href={`tel:${lead.telefono}`} style={{
              flex: 1, padding: "10px", borderRadius: 10, textAlign: "center",
              background: "rgba(5,150,105,0.15)", color: "#34d399",
              textDecoration: "none", fontSize: 13, fontWeight: 600,
              border: "1px solid rgba(5,150,105,0.3)",
            }}>📞 Llamar</a>
          )}
          <button onClick={onClose} style={{
            flex: 1, padding: "10px", borderRadius: 10,
            background: "rgba(255,255,255,0.05)", color: "#a0a0c0",
            border: "1px solid rgba(255,255,255,0.1)", fontSize: 13,
            fontWeight: 600, cursor: "pointer",
          }}>Cerrar</button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

const ESTADOS = ["Todos", "Contactado", "Propuesta enviada", "Reservo", "Atendido por Broker", "Nuevo"];

export default function LeadsPage() {
  const { contactos, loading, error } = useContactos();
  const [search, setSearch] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("Todos");
  const [vendedorFiltro, setVendedorFiltro] = useState("Todos");
  const [selected, setSelected] = useState<Contacto | null>(null);
  const [pagina, setPagina] = useState(1);
  const POR_PAGINA = 10;

  const vendedores = useMemo(() => {
    const set = new Set(contactos.map(c => c.propietario_contacto ?? "Sin asignar"));
    return ["Todos", ...Array.from(set)];
  }, [contactos]);

  const filtrados = useMemo(() => {
    return contactos.filter(c => {
      const nombre = getNombreCompleto(c).toLowerCase();
      const correo = (c.correo ?? "").toLowerCase();
      const matchSearch = !search || nombre.includes(search.toLowerCase()) || correo.includes(search.toLowerCase());
      const matchEstado = estadoFiltro === "Todos" || (c.estado_lead ?? "").includes(estadoFiltro);
      const matchVendedor = vendedorFiltro === "Todos" || (c.propietario_contacto ?? "Sin asignar") === vendedorFiltro;
      return matchSearch && matchEstado && matchVendedor;
    });
  }, [contactos, search, estadoFiltro, vendedorFiltro]);

  const totalPaginas = Math.ceil(filtrados.length / POR_PAGINA);
  const paginados = filtrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

  // Reset página al filtrar
  function setFiltro(fn: () => void) { fn(); setPagina(1); }

  return (
    <div style={{ color: "#fff" }}>
      {selected && <LeadModal lead={selected} onClose={() => setSelected(null)} />}

      {/* Título */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Leads 👥</h1>
        <p style={{ color: "#a0a0c0", fontSize: 13, marginTop: 4 }}>
          {loading ? "Cargando..." : `${filtrados.length} de ${contactos.length} contactos`}
          {!loading && <span style={{ marginLeft: 10, color: "#34d399", fontSize: 12 }}>● Supabase</span>}
        </p>
      </div>

      {/* Filtros */}
      <div style={{
        background: "rgba(15,15,42,0.8)", border: "1px solid rgba(124,58,237,0.15)",
        borderRadius: 14, padding: 16, marginBottom: 16,
        display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center",
      }}>
        {/* Buscador */}
        <div style={{ flex: "1 1 220px", position: "relative" }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 14 }}>🔍</span>
          <input
            value={search}
            onChange={e => setFiltro(() => setSearch(e.target.value))}
            placeholder="Buscar por nombre o correo..."
            style={{
              width: "100%", padding: "9px 12px 9px 34px",
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(124,58,237,0.2)",
              borderRadius: 10, color: "#fff", fontSize: 13, outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Estado */}
        <select
          value={estadoFiltro}
          onChange={e => setFiltro(() => setEstadoFiltro(e.target.value))}
          style={{
            padding: "9px 12px", borderRadius: 10, fontSize: 13,
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(124,58,237,0.2)",
            color: "#fff", outline: "none", cursor: "pointer",
          }}
        >
          {ESTADOS.map(e => <option key={e} value={e} style={{ background: "#0f0f2a" }}>{e}</option>)}
        </select>

        {/* Vendedor */}
        <select
          value={vendedorFiltro}
          onChange={e => setFiltro(() => setVendedorFiltro(e.target.value))}
          style={{
            padding: "9px 12px", borderRadius: 10, fontSize: 13,
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(124,58,237,0.2)",
            color: "#fff", outline: "none", cursor: "pointer",
          }}
        >
          {vendedores.map(v => <option key={v} value={v} style={{ background: "#0f0f2a" }}>{v}</option>)}
        </select>

        {/* Reset */}
        {(search || estadoFiltro !== "Todos" || vendedorFiltro !== "Todos") && (
          <button onClick={() => { setSearch(""); setEstadoFiltro("Todos"); setVendedorFiltro("Todos"); setPagina(1); }}
            style={{
              padding: "9px 14px", borderRadius: 10, fontSize: 13,
              background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.3)",
              color: "#f87171", cursor: "pointer",
            }}>✕ Limpiar</button>
        )}
      </div>

      {/* Error */}
      {error && (
        <div style={{
          padding: "12px 16px", borderRadius: 10, marginBottom: 16,
          background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.2)",
          color: "#f87171", fontSize: 13,
        }}>⚠️ {error}</div>
      )}

      {/* Tabla */}
      <div style={{
        background: "rgba(15,15,42,0.8)", border: "1px solid rgba(124,58,237,0.15)",
        borderRadius: 14, overflow: "hidden",
      }}>
        {/* Header tabla */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "50px 1fr 160px 160px 80px 80px",
          padding: "12px 20px",
          borderBottom: "1px solid rgba(124,58,237,0.12)",
        }}>
          {["#", "Contacto", "Estado", "Vendedor", "Score", ""].map(h => (
            <span key={h} style={{ color: "#a0a0c0", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8 }}>{h}</span>
          ))}
        </div>

        {/* Rows */}
        {loading ? (
          <div style={{ padding: "40px 20px", textAlign: "center", color: "#a0a0c0" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>👽</div>
            Cargando contactos desde Supabase...
          </div>
        ) : paginados.length === 0 ? (
          <div style={{ padding: "40px 20px", textAlign: "center", color: "#a0a0c0" }}>
            No se encontraron contactos con ese filtro.
          </div>
        ) : (
          paginados.map((c, i) => {
            const nombre = getNombreCompleto(c);
            const estado = getEstado(c);
            const score = calcularScore(c);
            const color = getEstadoColor(estado);
            const num = (pagina - 1) * POR_PAGINA + i + 1;

            return (
              <div
                key={c.id}
                onClick={() => setSelected(c)}
                style={{
                  display: "grid",
                  gridTemplateColumns: "50px 1fr 160px 160px 80px 80px",
                  padding: "14px 20px",
                  borderBottom: "1px solid rgba(124,58,237,0.06)",
                  cursor: "pointer",
                  transition: "background 0.15s",
                  alignItems: "center",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(124,58,237,0.06)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                {/* Número */}
                <span style={{ color: "#6b6b8a", fontSize: 13 }}>{num}</span>

                {/* Nombre + correo */}
                <div>
                  <p style={{ color: "#fff", fontSize: 14, fontWeight: 500, margin: 0 }}>{nombre}</p>
                  <p style={{ color: "#6b6b8a", fontSize: 12, margin: "2px 0 0" }}>
                    {c.correo ?? c.telefono ?? "—"}
                  </p>
                </div>

                {/* Estado */}
                <span style={{
                  display: "inline-block", padding: "4px 10px", borderRadius: 20,
                  fontSize: 11, fontWeight: 600,
                  background: `${color}22`, color,
                }}>{estado}</span>

                {/* Vendedor */}
                <span style={{ color: "#a0a0c0", fontSize: 13 }}>
                  {c.propietario_contacto ?? "Sin asignar"}
                </span>

                {/* Score */}
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ flex: 1, height: 4, borderRadius: 999, background: "rgba(255,255,255,0.08)" }}>
                    <div style={{
                      height: 4, borderRadius: 999, width: `${score}%`,
                      background: score >= 75 ? "#f59e0b" : score >= 55 ? "#7c3aed" : "#6b7280",
                    }} />
                  </div>
                  <span style={{ color: "#fff", fontSize: 12, width: 24, textAlign: "right" }}>{score}</span>
                </div>

                {/* Ver */}
                <span style={{ color: "#7c3aed", fontSize: 13, textAlign: "right" }}>Ver →</span>
              </div>
            );
          })
        )}
      </div>

      {/* Paginación */}
      {totalPaginas > 1 && (
        <div style={{
          display: "flex", justifyContent: "center", alignItems: "center",
          gap: 8, marginTop: 20,
        }}>
          <button
            onClick={() => setPagina(p => Math.max(1, p - 1))}
            disabled={pagina === 1}
            style={{
              padding: "8px 16px", borderRadius: 8, fontSize: 13,
              background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.25)",
              color: pagina === 1 ? "#6b6b8a" : "#a78bfa", cursor: pagina === 1 ? "default" : "pointer",
            }}
          >← Anterior</button>

          {Array.from({ length: totalPaginas }, (_, i) => i + 1)
            .filter(n => Math.abs(n - pagina) <= 2)
            .map(n => (
              <button key={n} onClick={() => setPagina(n)} style={{
                width: 36, height: 36, borderRadius: 8, fontSize: 13,
                background: n === pagina ? "#7c3aed" : "rgba(124,58,237,0.1)",
                border: `1px solid ${n === pagina ? "#7c3aed" : "rgba(124,58,237,0.25)"}`,
                color: "#fff", cursor: "pointer", fontWeight: n === pagina ? 700 : 400,
              }}>{n}</button>
            ))}

          <button
            onClick={() => setPagina(p => Math.min(totalPaginas, p + 1))}
            disabled={pagina === totalPaginas}
            style={{
              padding: "8px 16px", borderRadius: 8, fontSize: 13,
              background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.25)",
              color: pagina === totalPaginas ? "#6b6b8a" : "#a78bfa",
              cursor: pagina === totalPaginas ? "default" : "pointer",
            }}
          >Siguiente →</button>
        </div>
      )}
    </div>
  );
}
