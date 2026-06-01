"use client";
import { useState } from "react";

const SYSTEM = `Eres el asistente virtual de un apartamento turístico profesional en España.

DATOS DEL APARTAMENTO:
- Nombre: Apartamento Demo VivaHost
- Dirección: Calle Ejemplo 12, 3ºA, Torremolinos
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

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "¡Hola! Soy el asistente virtual de tu apartamento. Estoy aquí para ayudarte con check-in, WiFi, accesos, normas y cualquier duda. ¿En qué puedo ayudarte? 😊" }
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
      const reply = data.content?.[0]?.text || "Lo siento, hubo un error.";
      setMessages(m => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", content: "Error de conexión. Intenta de nuevo." }]);
    }
    setLoading(false);
  };

  return (
    <main style={{ minHeight: "100vh", background: "#E1F5EE", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <div style={{ width: "100%", maxWidth: 440, background: "#fff", borderRadius: 16, border: "1px solid #eee", overflow: "hidden", display: "flex", flexDirection: "column", height: 600 }}>
        {/* HEADER */}
        <div style={{ background: "#0F6E56", padding: "1rem 1.25rem", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#1D9E75", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🏠</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>Asistente VivaHost</div>
            <div style={{ fontSize: 12, color: "#9FE1CB" }}>● En línea 24/7</div>
          </div>
        </div>

        {/* MESSAGES */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1rem", display: "flex", flexDirection: "column", gap: 10 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{ maxWidth: "80%", padding: "10px 14px", borderRadius: 16, background: m.role === "user" ? "#0F6E56" : "#f0f0f0", color: m.role === "user" ? "#fff" : "#1a1a1a", fontSize: 14, lineHeight: 1.5, borderBottomRightRadius: m.role === "user" ? 4 : 16, borderBottomLeftRadius: m.role === "assistant" ? 4 : 16 }}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <div style={{ padding: "10px 14px", borderRadius: 16, background: "#f0f0f0", fontSize: 14, color: "#999", borderBottomLeftRadius: 4 }}>
                Escribiendo...
              </div>
            </div>
          )}
        </div>

        {/* CHIPS */}
        <div style={{ padding: "0 1rem 0.5rem", display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["WiFi", "Check-in", "Acceso", "Parking"].map(chip => (
            <button key={chip} onClick={() => setInput(chip)} style={{ padding: "4px 12px", borderRadius: 20, border: "1px solid #0F6E56", background: "#fff", color: "#0F6E56", fontSize: 12, cursor: "pointer" }}>
              {chip}
            </button>
          ))}
        </div>

        {/* INPUT */}
        <div style={{ padding: "0.75rem 1rem", borderTop: "1px solid #eee", display: "flex", gap: 8 }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && send()}
            placeholder="Escribe tu pregunta..."
            style={{ flex: 1, padding: "9px 14px", border: "1px solid #ddd", borderRadius: 20, fontSize: 14, outline: "none" }}
          />
          <button onClick={send} disabled={loading} style={{ width: 36, height: 36, borderRadius: "50%", background: "#0F6E56", border: "none", color: "#fff", cursor: "pointer", fontSize: 16 }}>
            ➤
          </button>
        </div>
      </div>
    </main>
  );
}