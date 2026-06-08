"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard/vendedor", icon: "🏠", label: "Inicio" },
  { href: "/dashboard/vendedor/leads", icon: "👥", label: "Leads" },
  { href: "/dashboard/vendedor/inventario", icon: "🚗", label: "Inventario" },
  { href: "/dashboard/vendedor/tareas", icon: "✅", label: "Tareas" },
  { href: "/dashboard/vendedor/chat", icon: "🤖", label: "Chat IA" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{
      width: 240,
      minHeight: "100vh",
      background: "#0f0f2a",
      borderRight: "1px solid rgba(124,58,237,0.2)",
      display: "flex",
      flexDirection: "column",
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px", borderBottom: "1px solid rgba(124,58,237,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "#7c3aed", display: "flex",
            alignItems: "center", justifyContent: "center", fontSize: 16,
          }}>
            👽
          </div>
          <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: 3, color: "#fff" }}>
            ALIENS AI
          </span>
        </div>
        <p style={{ color: "#a0a0c0", fontSize: 11, marginTop: 6 }}>Grupo Terrabona</p>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "16px 12px" }}>
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 12px",
                borderRadius: 8,
                marginBottom: 2,
                fontSize: 14,
                fontWeight: 500,
                textDecoration: "none",
                background: active ? "rgba(124,58,237,0.18)" : "transparent",
                color: active ? "#a78bfa" : "#a0a0c0",
                borderLeft: `3px solid ${active ? "#7c3aed" : "transparent"}`,
                transition: "all 0.15s",
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: "12px", borderTop: "1px solid rgba(124,58,237,0.2)" }}>
        <Link href="/" style={{
          display: "flex", alignItems: "center", gap: 12,
          padding: "10px 12px", borderRadius: 8,
          fontSize: 14, color: "#a0a0c0", textDecoration: "none",
        }}>
          <span>🚪</span>
          <span>Cerrar sesión</span>
        </Link>
      </div>
    </aside>
  );
}
