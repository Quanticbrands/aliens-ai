"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const router = useRouter();
  const { profile, loading, signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Si ya hay sesión activa, redirigir
  useEffect(() => {
    if (!loading && profile) {
      router.push(profile.rol === "gerente" ? "/dashboard/gerente" : "/dashboard/vendedor");
    }
  }, [profile, loading, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const err = await signIn(email, password);
    if (err) {
      setError("Correo o contraseña incorrectos. Intenta de nuevo.");
      setSubmitting(false);
    }
    // Si login OK, useEffect redirige automáticamente
  }

  if (loading) {
    return (
      <div style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        justifyContent: "center", background: "#0a0a1a",
      }}>
        <div style={{ color: "#a78bfa", fontSize: 28 }}>👽</div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", background: "#0a0a1a", position: "relative", overflow: "hidden",
    }}>
      {/* Estrellas */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {[...Array(80)].map((_, i) => (
          <div key={i} style={{
            position: "absolute", borderRadius: "50%", background: "#fff",
            width: i % 3 === 0 ? 2 : 1, height: i % 3 === 0 ? 2 : 1,
            top: ((i * 137.5) % 100) + "%",
            left: ((i * 97.3) % 100) + "%",
            opacity: i % 4 === 0 ? 0.5 : 0.15,
          }} />
        ))}
      </div>

      {/* Glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: 400, height: 400, borderRadius: "50%",
        background: "rgba(124,58,237,0.12)", filter: "blur(80px)",
        pointerEvents: "none",
      }} />

      {/* Card */}
      <div style={{
        position: "relative", zIndex: 10,
        width: "100%", maxWidth: 420, margin: "0 16px",
        background: "rgba(15,15,42,0.9)",
        border: "1px solid rgba(124,58,237,0.3)",
        borderRadius: 20, padding: 36,
        backdropFilter: "blur(20px)",
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 8 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 12,
              background: "#7c3aed", display: "flex",
              alignItems: "center", justifyContent: "center", fontSize: 22,
            }}>👽</div>
            <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: 4, color: "#fff" }}>
              ALIENS AI
            </span>
          </div>
          <p style={{ color: "#a0a0c0", fontSize: 13, margin: 0 }}>
            La tripulación inteligente de tu CRM
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div>
            <label style={{ color: "#fff", fontSize: 13, fontWeight: 500, display: "block", marginBottom: 6 }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="tu@empresa.com"
              required
              style={{
                width: "100%", padding: "12px 14px",
                background: "#1a1a3e", border: "1px solid rgba(124,58,237,0.3)",
                borderRadius: 10, color: "#fff", fontSize: 14, outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div>
            <label style={{ color: "#fff", fontSize: 13, fontWeight: 500, display: "block", marginBottom: 6 }}>
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                width: "100%", padding: "12px 14px",
                background: "#1a1a3e", border: "1px solid rgba(124,58,237,0.3)",
                borderRadius: 10, color: "#fff", fontSize: 14, outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          {error && (
            <div style={{
              padding: "10px 14px", borderRadius: 8,
              background: "rgba(220,38,38,0.12)",
              border: "1px solid rgba(220,38,38,0.3)",
              color: "#f87171", fontSize: 13,
            }}>
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            style={{
              width: "100%", padding: "13px",
              background: submitting ? "rgba(124,58,237,0.5)" : "linear-gradient(135deg, #7c3aed, #5b21b6)",
              border: "none", borderRadius: 10,
              color: "#fff", fontSize: 15, fontWeight: 700,
              cursor: submitting ? "default" : "pointer",
              marginTop: 4,
            }}
          >
            {submitting ? "Entrando..." : "Iniciar sesión →"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "#a0a0c0" }}>
          ¿Olvidaste tu contraseña?{" "}
          <span style={{ color: "#7c3aed", cursor: "pointer" }}>Recupérala aquí</span>
        </p>
      </div>
    </div>
  );
}
