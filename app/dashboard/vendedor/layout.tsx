"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Sidebar from "@/components/Sidebar";

export default function VendedorLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { profile, loading, signOut } = useAuth();

  useEffect(() => {
    if (!loading && !profile) router.push("/");
  }, [profile, loading, router]);

  if (loading || !profile) {
    return (
      <div style={{ minHeight: "100vh", background: "#0a0a1a", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 32 }}>👽</span>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0a0a1a" }}>
      <Sidebar />
      <main style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <header style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "14px 32px",
          background: "rgba(15,15,42,0.95)",
          borderBottom: "1px solid rgba(124,58,237,0.2)",
          flexShrink: 0,
        }}>
          <div>
            <p style={{ color: "#fff", fontWeight: 600, fontSize: 15, margin: 0 }}>
              {profile.nombre}
            </p>
            <p style={{ color: "#a0a0c0", fontSize: 12, margin: 0 }}>
              {profile.rol === "gerente" ? "Gerente" : "Vendedor"} · Grupo Terrabona
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              onClick={signOut}
              style={{
                padding: "6px 14px", borderRadius: 8, fontSize: 12,
                background: "transparent", border: "1px solid rgba(124,58,237,0.3)",
                color: "#a0a0c0", cursor: "pointer",
              }}
            >
              Cerrar sesión
            </button>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              background: "#7c3aed", display: "flex",
              alignItems: "center", justifyContent: "center",
              color: "#fff", fontWeight: 700, fontSize: 13,
            }}>
              {profile.iniciales}
            </div>
          </div>
        </header>
        <div style={{ flex: 1, padding: 32, overflow: "auto" }}>
          {children}
        </div>
      </main>
    </div>
  );
}
