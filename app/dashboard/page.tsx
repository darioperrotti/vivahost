"use client";
import Link from "next/link";
import { useState } from "react";

const properties = [
  { id: 1, name: "Apt. Centro Madrid", address: "Calle Gran Vía 45, 2ºB", status: "active", nuki: true },
  { id: 2, name: "Villa Torremolinos", address: "Av. del Mar 12, Torremolinos", status: "active", nuki: false },
  { id: 3, name: "Estudio Barceloneta", address: "Passeig Marítim 8, Barcelona", status: "setup", nuki: false },
];

const conversations = [
  { property: "Apt. Centro Madrid", msg: "¿A qué hora puedo hacer el check-in?", time: "hace 5m", resolved: false },
  { property: "Villa Torremolinos", msg: "El aire acondicionado no funciona bien", time: "hace 23m", resolved: false },
  { property: "Villa Torremolinos", msg: "¿Cuál es la contraseña del WiFi? — Resuelta por IA", time: "hace 1h", resolved: true },
  { property: "Estudio Barceloneta", msg: "El acceso funcionó perfectamente — Resuelta por IA", time: "hace 2h", resolved: true },
];

const SYSTEM = `Eres el asistente virtual de un apartamento turístico profesional en España.
DATOS DEL APARTAMENTO:
- Nombre: Apartamento Demo VivaHost
- Check-in: 16:00 | Check-out: 11:00
- WiFi: VivaHost_Demo | Contraseña: bienvenido2024
- Acceso: Código 4821, subir al 3º piso, puerta A
- Normas: No fumar, sin ruidos después de las 22h, máximo 4 huéspedes, no mascotas
- Emergencias: Carlos +34 600 123 456 (24h)
- Parking: Público a 200m, Calle Mayor, 12€/día
- Restaurantes: La Carihuela (pescado, 5 min), Bar del Puerto (tapas, frente al mar)
- Farmacia: C/ Urgell 12, abierta 24h
INSTRUCCIONES:
- Responde siempre en el idioma del huésped
- Sé conciso, amable y profesional — máximo 3-4 líneas
- Si hay emergencia real: da el contacto de Carlos inmediatamente
- Nunca inventes datos que no tienes`;

type Message = { role: "user" | "assistant"; content: string };

export default function Dashboard() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "¡Hola! Soy el asistente virtual de tu apartamento. ¿En qué puedo ayudarte? 😊" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: "user", content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages, systemPrompt: SYSTEM }),
      });
      const data = await res.json();
      setMessages(m => [...m, { role: "assistant", content: data.content?.[0]?.text || "Error." }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", content: "Error de conexión." }]);
    }
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      {/* SIDEBAR */}
      <aside style={{ width: 220, background: "#0F6E56", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "1.25rem 1rem", borderBottom: "1px solid rgba(255,255,255,0.1)", fontSize: 18, fontWeight: 700, color: "#fff" }}>VivaHost</div>
        <nav style={{ flex: 1, padding: "0.75rem 0" }}>
          {[
            { label: "Dashboard", href: "/dashboard", active: true },
            { label: "Propiedades", href: "#", active: false },
            { label: "Conversaciones", href: "#", active: false },
            { label: "Cerraduras", href: "#", active: false },
            { label: "Alertas", href: "#", active: false },
            { label: "Analytics", href: "#", active: false },
            { label: "Configuración", href: "#", active: false },
          ].map((item) => (
            <Link key={item.label} href={item.href} style={{ display: "block", padding: "8px 1rem", fontSize: 13, color: "#fff", background: item.active ? "rgba(255,255,255,0.15)" : "transparent", textDecoration: "none" }}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div style={{ padding: "0.75rem 1rem", borderTop: "1px solid rgba(255,255,255,0.1)", fontSize: 12, color: "#fff" }}>
          Darío · Plan Pro
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", background: "#f9fafb", position: "relative" }}>
        <div style={{ padding: "1rem 1.5rem", background: "#fff", borderBottom: "1px solid #eee", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>Dashboard</div>
          <Link href="/properties/new" style={{ background: "#0F6E56", color: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>+ Nueva propiedad</Link>
        </div>

        <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ background: "#FAEEDA", border: "1px solid #EF9F27", borderRadius: 10, padding: "10px 16px", fontSize: 13, color: "#854F0B" }}>
            ⚠️ 2 conversaciones requieren atención humana
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {[
              { label: "Propiedades", value: "3", sub: "activas" },
              { label: "Mensajes hoy", value: "24", sub: "12 automatizados" },
              { label: "Tasa resolución", value: "87%", sub: "sin intervención" },
              { label: "Accesos enviados", value: "6", sub: "vía Nuki hoy" },
            ].map((m) => (
              <div key={m.label} style={{ background: "#fff", border: "1px solid #eee", borderRadius: 10, padding: "1rem" }}>
                <div style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>{m.label}</div>
                <div style={{ fontSize: 26, fontWeight: 700, color: "#1a1a1a" }}>{m.value}</div>
                <div style={{ fontSize: 12, color: "#0F6E56", marginTop: 2 }}>{m.sub}</div>
              </div>
            ))}
          </div>

          <div>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Propiedades</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {properties.map((prop) => (
                <div key={prop.id} style={{ background: "#fff", border: "1px solid #eee", borderRadius: 10, padding: "0.875rem 1rem", display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: "#E1F5EE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>🏠</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{prop.name}</div>
                    <div style={{ fontSize: 12, color: "#666" }}>{prop.address}</div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 20, background: prop.status === "active" ? "#E1F5EE" : "#FFF3CD", color: prop.status === "active" ? "#0F6E56" : "#856404", fontWeight: 500 }}>
                      {prop.status === "active" ? "Activo" : "Configurando"}
                    </span>
                    {prop.nuki && <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 20, background: "#E6F1FB", color: "#185FA5", fontWeight: 500 }}>Nuki</span>}
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button style={{ width: 30, height: 30, borderRadius: 6, border: "1px solid #eee", background: "transparent", cursor: "pointer", fontSize: 14 }}>👁</button>
                    <button style={{ width: 30, height: 30, borderRadius: 6, border: "1px solid #eee", background: "transparent", cursor: "pointer", fontSize: 14 }}>✏️</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Conversaciones recientes</div>
            <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 10, overflow: "hidden" }}>
              {conversations.map((c, i) => (
                <div key={i} style={{ padding: "0.75rem 1rem", borderBottom: i < conversations.length - 1 ? "1px solid #f0f0f0" : "none", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: c.resolved ? "#ccc" : "#0F6E56", flexShrink: 0 }}></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{c.property}</div>
                    <div style={{ fontSize: 12, color: "#666", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.msg}</div>
                  </div>
                  <div style={{ fontSize: 11, color: "#999", flexShrink: 0 }}>{c.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CHAT FLOTANTE */}
        {chatOpen && (
          <div style={{ position: "fixed", bottom: 100, right: 32, width: 360, height: 500, background: "#fff", borderRadius: 16, border: "1px solid #d0e4df", boxShadow: "0 8px 32px rgba(0,0,0,0.15)", display: "flex", flexDirection: "column", zIndex: 200 }}>
            <div style={{ background: "#0F6E56", padding: "0.875rem 1rem", borderRadius: "16px 16px 0 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ fontSize: 18 }}>🏠</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Asistente VivaHost</div>
                  <div style={{ fontSize: 11, color: "#9FE1CB" }}>● En línea 24/7</div>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} style={{ background: "transparent", border: "none", color: "#fff", fontSize: 18, cursor: "pointer" }}>✕</button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "0.875rem", display: "flex", flexDirection: "column", gap: 8, background: "#f5f9f8" }}>
              {messages.map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                  <div style={{ maxWidth: "80%", padding: "8px 12px", borderRadius: 14, background: m.role === "user" ? "#0F6E56" : "#fff", color: m.role === "user" ? "#fff" : "#1a1a1a", fontSize: 13, lineHeight: 1.5, border: m.role === "assistant" ? "1px solid #d0e4df" : "none", borderBottomRightRadius: m.role === "user" ? 4 : 14, borderBottomLeftRadius: m.role === "assistant" ? 4 : 14 }}>
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div style={{ display: "flex", justifyContent: "flex-start" }}>
                  <div style={{ padding: "8px 12px", borderRadius: 14, background: "#fff", fontSize: 13, color: "#999", border: "1px solid #d0e4df" }}>Escribiendo...</div>
                </div>
              )}
            </div>

            <div style={{ padding: "0.5rem", display: "flex", gap: 6, flexWrap: "wrap", background: "#fff", borderTop: "1px solid #eef4f2" }}>
              {["WiFi", "Check-in", "Acceso", "Parking"].map(chip => (
                <button key={chip} onClick={() => setInput(chip)} style={{ padding: "3px 10px", borderRadius: 20, border: "1px solid #0F6E56", background: "#E1F5EE", color: "#0F6E56", fontSize: 11, cursor: "pointer", fontWeight: 500 }}>{chip}</button>
              ))}
            </div>

            <div style={{ padding: "0.625rem", borderTop: "1px solid #eef4f2", display: "flex", gap: 6, background: "#fff", borderRadius: "0 0 16px 16px" }}>
              <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Escribe tu pregunta..." style={{ flex: 1, padding: "8px 12px", border: "1px solid #d0e4df", borderRadius: 20, fontSize: 13, outline: "none", background: "#f5f9f8" }} />
              <button onClick={send} disabled={loading} style={{ width: 34, height: 34, borderRadius: "50%", background: "#0F6E56", border: "none", color: "#fff", cursor: "pointer", fontSize: 14 }}>➤</button>
            </div>
          </div>
        )}

        {/* BOTÓN FLOTANTE */}
        <button onClick={() => setChatOpen(!chatOpen)} style={{ position: "fixed", bottom: 32, right: 32, width: 56, height: 56, borderRadius: "50%", background: "#0F6E56", border: "none", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.2)", zIndex: 100 }}>
          {chatOpen ? "✕" : "💬"}
        </button>
      </main>
    </div>
  );
}