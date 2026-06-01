import Link from "next/link";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", background: "#fff" }}>
      {/* NAV */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem 2rem", borderBottom: "1px solid #eee" }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: "#0F6E56" }}>VivaHost</span>
        <div style={{ display: "flex", gap: 16 }}>
          <Link href="/login" style={{ fontSize: 14, color: "#666", textDecoration: "none" }}>Iniciar sesión</Link>
          <Link href="/login" style={{ background: "#0F6E56", color: "#fff", padding: "8px 18px", borderRadius: 8, fontSize: 14, textDecoration: "none" }}>Empezar gratis</Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ textAlign: "center", padding: "5rem 2rem 3rem" }}>
        <div style={{ display: "inline-block", background: "#E1F5EE", color: "#0F6E56", fontSize: 13, fontWeight: 500, padding: "4px 14px", borderRadius: 20, marginBottom: 24 }}>
          AI Guest Operations Manager
        </div>
        <h1 style={{ fontSize: 48, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.2, marginBottom: 20, maxWidth: 700, margin: "0 auto 20px" }}>
          Tu recepcionista virtual para alquileres turísticos
        </h1>
        <p style={{ fontSize: 18, color: "#666", maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.6 }}>
          Atiende huéspedes 24/7, automatiza accesos, gestiona incidencias y protege tu reputación. Sin intervención humana.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/login" style={{ background: "#0F6E56", color: "#fff", padding: "14px 32px", borderRadius: 10, fontSize: 16, fontWeight: 600, textDecoration: "none" }}>
            Crear mi asistente gratis
          </Link>
          <Link href="#features" style={{ border: "1px solid #ddd", color: "#333", padding: "14px 32px", borderRadius: 10, fontSize: 16, textDecoration: "none" }}>
            Ver cómo funciona
          </Link>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: "#0F6E56", padding: "2.5rem 2rem" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "4rem", flexWrap: "wrap" }}>
          {[
            { n: "80%", label: "menos consultas manuales" },
            { n: "24/7", label: "atención al huésped" },
            { n: "5 min", label: "para configurar" },
            { n: "3 idiomas", label: "ES · EN · FR" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center", color: "#fff" }}>
              <div style={{ fontSize: 32, fontWeight: 700 }}>{s.n}</div>
              <div style={{ fontSize: 14, opacity: 0.8, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: "5rem 2rem" }}>
        <h2 style={{ textAlign: "center", fontSize: 32, fontWeight: 700, marginBottom: 48 }}>Todo lo que necesita tu agencia</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, maxWidth: 1000, margin: "0 auto" }}>
          {[
            { icon: "🤖", title: "Asistente IA conversacional", desc: "No responde con plantillas. Entiende contexto y resuelve como un recepcionista real." },
            { icon: "🔑", title: "Accesos automáticos con Nuki", desc: "Genera y envía códigos de acceso temporales al confirmar la reserva. Sin intervención." },
            { icon: "📋", title: "Registro de viajeros", desc: "Recoge datos del huésped y los envía automáticamente al sistema oficial. Cumple normativa." },
            { icon: "⭐", title: "Protección de reseñas", desc: "Detecta insatisfacción antes de que se publique. Alerta al gestor y propone solución." },
            { icon: "📊", title: "Analytics operativos", desc: "Informes semanales automáticos: incidencias, tiempos, apartamentos problemáticos." },
            { icon: "💬", title: "WhatsApp nativo", desc: "Los huéspedes escriben donde quieren. VivaHost responde en segundos." },
          ].map((f) => (
            <div key={f.title} style={{ background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: "1.5rem" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
              <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: "#666", lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section style={{ background: "#f9fafb", padding: "5rem 2rem" }}>
        <h2 style={{ textAlign: "center", fontSize: 32, fontWeight: 700, marginBottom: 48 }}>Precios simples y transparentes</h2>
        <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { name: "Starter", price: "49€", props: "Hasta 3 propiedades", featured: false },
            { name: "Pro", price: "149€", props: "Hasta 15 propiedades", featured: true },
            { name: "Agency", price: "399€", props: "Ilimitadas", featured: false },
          ].map((p) => (
            <div key={p.name} style={{ background: "#fff", border: p.featured ? "2px solid #0F6E56" : "1px solid #eee", borderRadius: 16, padding: "2rem", minWidth: 220, textAlign: "center", position: "relative" }}>
              {p.featured && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "#0F6E56", color: "#fff", fontSize: 12, padding: "3px 14px", borderRadius: 20 }}>Más popular</div>}
              <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{p.name}</div>
              <div style={{ fontSize: 36, fontWeight: 700, color: "#0F6E56" }}>{p.price}<span style={{ fontSize: 14, color: "#666", fontWeight: 400 }}>/mes</span></div>
              <div style={{ fontSize: 14, color: "#666", margin: "12px 0 24px" }}>{p.props}</div>
              <Link href="/login" style={{ display: "block", background: p.featured ? "#0F6E56" : "#f0f0f0", color: p.featured ? "#fff" : "#333", padding: "10px 0", borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
                Empezar
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ textAlign: "center", padding: "2rem", borderTop: "1px solid #eee", color: "#999", fontSize: 13 }}>
        VivaHost © 2025 — AI Guest Operations Manager para alquileres turísticos en España
      </footer>
    </main>
  );
}