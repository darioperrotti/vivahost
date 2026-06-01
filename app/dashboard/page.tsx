"use client";
import Link from "next/link";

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

export default function Dashboard() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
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
            <Link key={item.label} href={item.href} style={{ display: "block", padding: "8px 1rem", fontSize: 13, color: item.active ? "#fff" : "#fff", background: item.active ? "rgba(255,255,255,0.15)" : "transparent", textDecoration: "none" }}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div style={{ padding: "0.75rem 1rem", borderTop: "1px solid rgba(255,255,255,0.1)", fontSize: 12, color: "#fff" }}>
          Darío · Plan Pro
        </div>
      </aside>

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

        {/* BOTÓN CHAT FLOTANTE */}
        <Link href="/chat" style={{ position: "fixed", bottom: 32, right: 32, width: 56, height: 56, borderRadius: "50%", background: "#0F6E56", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, textDecoration: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.2)", zIndex: 100 }}>
          💬
        </Link>
      </main>
    </div>
  );
}