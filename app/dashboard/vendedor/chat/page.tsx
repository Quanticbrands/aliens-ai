"use client";

import { useState, useRef, useEffect } from "react";
import { useContactos, getNombreCompleto, getEstado, calcularScore } from "@/hooks/useContactos";

type Message = {
  role: "user" | "captain";
  text: string;
  time: string;
};

function now() {
  return new Date().toLocaleTimeString("es-NI", { hour: "2-digit", minute: "2-digit" });
}

function generateResponse(question: string, contactos: ReturnType<typeof useContactos>["contactos"], loading: boolean): string {
  const q = question.toLowerCase();

  if (loading) return "Aún estoy cargando los datos de Supabase, dame un segundo... ⏳";

  const total = contactos.length;
  const calientes = contactos.filter(c => {
    const e = (c.estado_lead ?? "").toLowerCase();
    return e.includes("propuesta") || e.includes("reservo") || e.includes("caliente");
  });
  const contactados = contactos.filter(c => (c.estado_lead ?? "").toLowerCase().includes("contactado"));
  const porVendedor: Record<string, number> = {};
  contactos.forEach(c => {
    const v = c.propietario_contacto ?? "Sin asignar";
    porVendedor[v] = (porVendedor[v] ?? 0) + 1;
  });
  const vendedorTop = Object.entries(porVendedor).sort((a, b) => b[1] - a[1])[0];
  const topLeads = [...contactos].sort((a, b) => calcularScore(b) - calcularScore(a)).slice(0, 3);

  if (q.includes("cuántos") || q.includes("cuantos") || q.includes("total") || q.match(/\bleads\b/)) {
    return `📊 Tienes **${total} contactos** en tu CRM.\n\n🔥 **${calientes.length}** con propuesta o reserva\n📞 **${contactados.length}** contactados\n👤 Sin asignar: ${porVendedor["Sin asignar"] ?? 0}\n\n¿Quieres ver los de mayor prioridad?`;
  }
  if (q.includes("mejor lead") || q.includes("prioridad") || q.includes("top") || q.includes("más importante") || q.includes("caliente")) {
    const top = topLeads[0];
    if (!top) return "No encontré leads con suficiente información para priorizar.";
    return `🥇 Tu lead más prioritario ahora mismo:\n\n**${getNombreCompleto(top)}**\nEstado: ${getEstado(top)}\nVendedor: ${top.propietario_contacto ?? "Sin asignar"}\nScore: ${calcularScore(top)}/99\n\nTe recomiendo contactarlo hoy.`;
  }
  if (q.includes("top 3") || q.includes("mejores 3") || q.includes("tres mejores")) {
    return `🏆 Tus 3 leads más prioritarios:\n\n${topLeads.map((l, i) =>
      `${i + 1}. **${getNombreCompleto(l)}** — ${getEstado(l)} (score ${calcularScore(l)})`
    ).join("\n")}`;
  }
  if (q.includes("vendedor") || q.includes("asignado")) {
    const lista = Object.entries(porVendedor).sort((a, b) => b[1] - a[1]).map(([v, n]) => `• ${v}: ${n} leads`).join("\n");
    return `👥 Leads por vendedor:\n\n${lista}\n\n🥇 **${vendedorTop?.[0]}** lidera con ${vendedorTop?.[1]} leads.`;
  }
  if (q.includes("propuesta")) {
    const n = calientes.filter(c => (c.estado_lead ?? "").toLowerCase().includes("propuesta")).length;
    return `📋 **${n} leads** tienen propuesta enviada. Están en zona de cierre — te recomiendo dar seguimiento en las próximas 24 horas.`;
  }
  if (q.includes("reserv")) {
    const reservas = calientes.filter(c => (c.estado_lead ?? "").toLowerCase().includes("reservo"));
    return `✅ **${reservas.length} contacto(s) ya reservaron:**\n\n${reservas.map(r => `• ${getNombreCompleto(r)} — ${r.propietario_contacto ?? "Sin asignar"}`).join("\n") || "Sin datos adicionales."}`;
  }
  if (q.includes("consejo") || q.includes("qué hago") || q.includes("que hago") || q.includes("recomienda") || q.includes("ayuda")) {
    const top = topLeads[0];
    return `💡 Mi recomendación para hoy:\n\n1. 📞 Llama a **${getNombreCompleto(top)}** — score ${calcularScore(top)}/99\n2. 📋 Revisa los **${calientes.length} leads** en zona de cierre\n3. ⚡ Actualiza estados de contactos sin actividad reciente`;
  }
  if (q.includes("guión") || q.includes("guion") || q.includes("llamada") || q.includes("qué digo")) {
    const top = topLeads[0];
    const nombre = getNombreCompleto(top).split(" ")[0];
    return `📞 Guión para **${getNombreCompleto(top)}**:\n\n"Buenos días ${nombre}, te llamo de Grupo Terrabona. Quería hacer seguimiento a tu consulta. ¿Tuviste oportunidad de revisar la información que te enviamos?"\n\n**Tip:** Si ya revisó la propuesta, pregunta cuándo podría venir a verlo en persona. El cierre cara a cara tiene 3x más probabilidad de éxito.`;
  }
  if (q.includes("hola") || q.includes("buenos") || q.includes("hey")) {
    return `¡Hola! 👋 Tengo **${total} contactos** listos para analizar. Pregúntame:\n\n• "¿Cuántos leads tengo?"\n• "¿Cuál es mi mejor lead?"\n• "Dame un consejo para hoy"\n• "Dame un guión de llamada"`;
  }
  return `Con base en tus **${total} contactos**, puedo ayudarte con:\n\n📊 Resumen de leads\n🏆 Priorización de contactos\n👥 Distribución por vendedor\n📞 Guiones de llamada\n💡 Recomendaciones del día`;
}

const SUGGESTIONS = [
  "¿Cuántos leads tengo?",
  "¿Cuál es mi mejor lead?",
  "Dame un consejo para hoy",
  "Dame un guión de llamada",
];

function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";

  const formatted = msg.text.split("\n").map((line, i) => {
    const html = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    return (
      <p key={i} style={{ margin: "2px 0", lineHeight: 1.6 }}
        dangerouslySetInnerHTML={{ __html: html || "&nbsp;" }} />
    );
  });

  return (
    <div style={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start", marginBottom: 16 }}>
      {!isUser && (
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          background: "rgba(124,58,237,0.25)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 16, marginRight: 10, flexShrink: 0, marginTop: 2,
        }}>👽</div>
      )}
      <div style={{ maxWidth: "72%" }}>
        <div style={{
          padding: "12px 16px",
          borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
          background: isUser ? "#7c3aed" : "rgba(15,15,42,0.95)",
          border: isUser ? "none" : "1px solid rgba(124,58,237,0.25)",
          color: "#fff",
          fontSize: 14,
        }}>
          {formatted}
        </div>
        <p style={{ fontSize: 11, color: "#6b6b8a", marginTop: 4, paddingLeft: 4 }}>{msg.time}</p>
      </div>
    </div>
  );
}

export default function ChatCaptainPage() {
  const { contactos, loading } = useContactos();
  const [messages, setMessages] = useState<Message[]>([{
    role: "captain",
    text: "¡Hola! Soy Captain Agent 👽 Tu copiloto de ventas. Estoy analizando tu base de datos en tiempo real. ¿En qué te puedo ayudar hoy?",
    time: now(),
  }]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  function handleSend(text?: string) {
    const msg = text ?? input;
    if (!msg.trim() || thinking) return;
    setMessages(prev => [...prev, { role: "user", text: msg, time: now() }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      const response = generateResponse(msg, contactos, loading);
      setMessages(prev => [...prev, { role: "captain", text: response, time: now() }]);
      setThinking(false);
    }, 800 + Math.random() * 500);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 130px)" }}>

      {/* Header Captain */}
      <div style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "0 0 16px 0",
        borderBottom: "1px solid rgba(124,58,237,0.15)",
        marginBottom: 16,
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: "50%",
          background: "rgba(124,58,237,0.15)",
          border: "2px solid rgba(124,58,237,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
        }}>👽</div>
        <div>
          <p style={{ color: "#fff", fontWeight: 700, fontSize: 16, margin: 0 }}>Captain Agent</p>
          <p style={{ color: "#a0a0c0", fontSize: 12, margin: 0, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
            {loading ? "Cargando datos de Supabase..." : `En línea · ${contactos.length} contactos disponibles`}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", paddingRight: 4 }}>
        {messages.map((msg, i) => <MessageBubble key={i} msg={msg} />)}

        {thinking && (
          <div style={{ display: "flex", marginBottom: 16 }}>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: "rgba(124,58,237,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, marginRight: 10, flexShrink: 0,
            }}>👽</div>
            <div style={{
              padding: "12px 18px",
              borderRadius: "18px 18px 18px 4px",
              background: "rgba(15,15,42,0.95)",
              border: "1px solid rgba(124,58,237,0.25)",
              display: "flex", gap: 5, alignItems: "center",
            }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: "#7c3aed",
                  animation: "bounce 1s infinite",
                  animationDelay: `${i * 0.18}s`,
                }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12, marginTop: 8 }}>
          {SUGGESTIONS.map(s => (
            <button key={s} onClick={() => handleSend(s)} style={{
              padding: "7px 14px", borderRadius: 20, fontSize: 13,
              background: "rgba(124,58,237,0.12)",
              border: "1px solid rgba(124,58,237,0.3)",
              color: "#a78bfa", cursor: "pointer",
            }}>
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ display: "flex", gap: 10, alignItems: "flex-end", marginTop: 8 }}>
        <div style={{
          flex: 1, borderRadius: 24,
          background: "rgba(15,15,42,0.95)",
          border: "1px solid rgba(124,58,237,0.3)",
          overflow: "hidden",
        }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder="Pregúntale algo a Captain Agent..."
            rows={1}
            style={{
              width: "100%", padding: "13px 18px",
              background: "transparent", border: "none", outline: "none",
              color: "#fff", fontSize: 14, resize: "none",
              fontFamily: "inherit",
            }}
          />
        </div>
        <button
          onClick={() => handleSend()}
          disabled={!input.trim() || thinking}
          style={{
            width: 44, height: 44, borderRadius: "50%",
            background: input.trim() && !thinking ? "#7c3aed" : "rgba(124,58,237,0.3)",
            border: "none", cursor: input.trim() && !thinking ? "pointer" : "default",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0, transition: "all 0.2s",
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" style={{ width: 18, height: 18 }}>
            <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
          </svg>
        </button>
      </div>

      <style>{`@keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }`}</style>
    </div>
  );
}
