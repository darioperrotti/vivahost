import Link from "next/link";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", background: "#F2F7F5", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      {/* NAV */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1.25rem 3rem", borderBottom: "1px solid #C8DDD8", position: "sticky", top: 0, background: "#F2F7F5", zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#0F6E56" }}></div>
          <span style={{ fontSize: 20, fontWeight: 700, color: "#0F6E56" }}>VivaHost</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <a href="#features" style={{ fontSize: 14, color: "#666", textDecoration: "none" }}>Funciones</a>
          <a href="#pricing" style={{ fontSize: 14, color: "#666", textDecoration: "none" }}>Precios</a>
          <a href="#how" style={{ fontSize: 14, color: "#666", textDecoration: "none" }}>Cómo funciona</a>
          <Link href="/login" style={{ fontSize: 14, color: "#666", textDecoration: "none" }}>Iniciar sesión</Link>
          <Link href="/login" style={{ background: "#0F6E56", color: "#fff", padding: "9px 20px", borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>Empezar gratis</Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", minHeight: "90vh", display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: "url('/concierge-horizontal.png')",
          backgroundSize: "cover",
          backgroundPosition: "center 20%",
          backgroundAttachment: "fixed",
          opacity: 0.90,
        }} />
        <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(to right, rgba(242,247,245,0.95) 40%, rgba(242,247,245,0.4) 100%)" }} />

        <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", padding: "4rem 3rem", display: "grid", gridTemplateColumns: "1fr 400px", gap: 60, alignItems: "center", width: "100%" }}>
          {/* TEXTO */}
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#E1F5EE", color: "#0F6E56", fontSize: 13, fontWeight: 500, padding: "5px 14px", borderRadius: 20, marginBottom: 28 }}>
              <span>●</span> Nuevo — Integración con Nuki y cerraduras inteligentes
            </div>
            <h1 style={{ fontSize: 56, fontWeight: 800, color: "#0a0a0a", lineHeight: 1.1, marginBottom: 24, letterSpacing: "-0.02em" }}>
              Tu recepcionista<br />
              <span style={{ color: "#0F6E56" }}>virtual 24/7</span><br />
              para alquileres
            </h1>
            <p style={{ fontSize: 18, color: "#444", lineHeight: 1.7, marginBottom: 40, maxWidth: 500 }}>
              VivaHost atiende a tus huéspedes en español, inglés y francés, automatiza accesos con Nuki, gestiona incidencias y protege tu reputación online. Sin intervención humana.
            </p>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <Link href="/login" style={{ background: "#0F6E56", color: "#fff", padding: "14px 28px", borderRadius: 10, fontSize: 16, fontWeight: 700, textDecoration: "none", display: "inline-block" }}>
                Crear mi asistente gratis →
              </Link>
              <Link href="/dashboard" style={{ color: "#0F6E56", fontSize: 15, fontWeight: 500, textDecoration: "none" }}>
                Ver demo en vivo ↗
              </Link>
            </div>
            <div style={{ marginTop: 32, display: "flex", gap: 24 }}>
              {["Sin tarjeta de crédito", "Listo en 5 minutos", "Cancela cuando quieras"].map(t => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#555" }}>
                  <span style={{ color: "#0F6E56", fontWeight: 700 }}>✓</span> {t}
                </div>
              ))}
            </div>
          </div>

          {/* CHAT BUBBLE */}
          <div style={{ background: "#f5f9f8", borderRadius: 20, border: "1px solid #d0e4df", overflow: "hidden", boxShadow: "0 20px 60px rgba(15,110,86,0.18)" }}>
            <div style={{ background: "#0F6E56", padding: "0.875rem 1.25rem", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#1D9E75", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🏠</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Asistente VivaHost</div>
                <div style={{ fontSize: 11, color: "#9FE1CB" }}>● En línea 24/7</div>
              </div>
            </div>
            <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { role: "bot", text: "¡Hola! Bienvenido a tu apartamento. ¿En qué puedo ayudarte? 😊" },
                { role: "user", text: "Llegamos tarde, el código no funciona y necesitamos una farmacia" },
                { role: "bot", text: "El código correcto es 4821 🔑\n\nSi sigue sin funcionar: Carlos +34 600 123 456 (24h)\n\nFarmacia más cercana: C/ Urgell 12, a 4 min 💊" },
              ].map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                  <div style={{ maxWidth: "82%", padding: "10px 14px", borderRadius: 14, background: m.role === "user" ? "#0F6E56" : "#fff", color: m.role === "user" ? "#fff" : "#1a1a1a", fontSize: 13, lineHeight: 1.6, border: m.role === "bot" ? "1px solid #d0e4df" : "none", borderBottomRightRadius: m.role === "user" ? 4 : 14, borderBottomLeftRadius: m.role === "bot" ? 4 : 14, whiteSpace: "pre-line" }}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: "#0F6E56", padding: "3rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 40 }}>
          {[
            { n: "80%", label: "menos consultas manuales" },
            { n: "24/7", label: "atención al huésped" },
            { n: "5 min", label: "configuración inicial" },
            { n: "3+", label: "idiomas soportados" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 40, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>{s.n}</div>
              <div style={{ fontSize: 14, color: "#9FE1CB", marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" style={{ padding: "6rem 3rem", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#0F6E56", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Cómo funciona</div>
          <h2 style={{ fontSize: 40, fontWeight: 800, color: "#0a0a0a", letterSpacing: "-0.02em" }}>Listo en 3 pasos</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40 }}>
          {[
            { n: "01", title: "Añade tu propiedad", desc: "Rellena la ficha con WiFi, accesos, normas y recomendaciones locales. 5 minutos." },
            { n: "02", title: "Activa tu asistente", desc: "VivaHost genera automáticamente un asistente personalizado para cada propiedad." },
            { n: "03", title: "Tus huéspedes lo usan", desc: "Por WhatsApp, web o widget embebible. Respuestas instantáneas, sin intervención." },
          ].map((s) => (
            <div key={s.n} style={{ padding: "2rem", background: "#E8F2EF", borderRadius: 16, border: "1px solid #C8DDD8" }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: "#C8DDD8", marginBottom: 16 }}>{s.n}</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: "6rem 3rem", background: "#E8F2EF" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#0F6E56", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Funciones</div>
            <h2 style={{ fontSize: 40, fontWeight: 800, color: "#0a0a0a", letterSpacing: "-0.02em" }}>Todo lo que necesita tu agencia</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { icon: "🤖", title: "IA conversacional real", desc: "No plantillas. Entiende contexto, recuerda la conversación y responde como un recepcionista de hotel de 5 estrellas." },
              { icon: "🔑", title: "Accesos automáticos Nuki", desc: "Genera y envía códigos temporales al confirmar la reserva. Sin intervención humana. Con registro completo." },
              { icon: "📋", title: "Registro de viajeros", desc: "Recoge datos del huésped y los envía al sistema oficial automáticamente. Cumple normativa española." },
              { icon: "⭐", title: "Protección de reseñas", desc: "Detecta insatisfacción antes de que se publique y alerta al gestor con propuesta de solución." },
              { icon: "💬", title: "WhatsApp nativo", desc: "Los huéspedes escriben donde quieren. VivaHost responde en segundos en su idioma." },
              { icon: "📊", title: "Analytics operativos", desc: "Informes semanales automáticos: incidencias, tiempos de respuesta y apartamentos problemáticos." },
            ].map((f) => (
              <div key={f.title} style={{ background: "#fff", border: "1px solid #C8DDD8", borderRadius: 16, padding: "1.75rem" }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ padding: "6rem 3rem", background: "#F2F7F5" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#0F6E56", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Precios</div>
            <h2 style={{ fontSize: 40, fontWeight: 800, color: "#0a0a0a", letterSpacing: "-0.02em" }}>Simple y transparente</h2>
            <p style={{ fontSize: 16, color: "#666", marginTop: 12 }}>Sin permanencia. Cancela cuando quieras.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { name: "Starter", price: "49", props: "Hasta 3 propiedades", features: ["Asistente IA 24/7", "Widget embebible", "ES + EN", "Soporte email"], featured: false },
              { name: "Pro", price: "149", props: "Hasta 15 propiedades", features: ["Todo lo de Starter", "Integración Nuki", "Registro de viajeros", "WhatsApp", "Analytics completo"], featured: true },
              { name: "Agency", price: "399", props: "Propiedades ilimitadas", features: ["Todo lo de Pro", "API access", "Soporte dedicado", "Onboarding personalizado"], featured: false },
            ].map((p) => (
              <div key={p.name} style={{ background: p.featured ? "#0F6E56" : "#fff", border: p.featured ? "none" : "1px solid #C8DDD8", borderRadius: 20, padding: "2rem", position: "relative", boxShadow: p.featured ? "0 20px 60px rgba(15,110,86,0.25)" : "none" }}>
                {p.featured && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "#E1F5EE", color: "#0F6E56", fontSize: 12, fontWeight: 700, padding: "4px 16px", borderRadius: 20 }}>Más popular</div>}
                <div style={{ fontSize: 16, fontWeight: 700, color: p.featured ? "#9FE1CB" : "#666", marginBottom: 8 }}>{p.name}</div>
                <div style={{ fontSize: 48, fontWeight: 800, color: p.featured ? "#fff" : "#0a0a0a", letterSpacing: "-0.02em" }}>{p.price}<span style={{ fontSize: 16, fontWeight: 400, color: p.featured ? "#9FE1CB" : "#666" }}>€/mes</span></div>
                <div style={{ fontSize: 14, color: p.featured ? "#9FE1CB" : "#666", margin: "8px 0 24px" }}>{p.props}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                  {p.features.map(f => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: p.featured ? "#fff" : "#333" }}>
                      <span style={{ color: p.featured ? "#9FE1CB" : "#0F6E56", fontWeight: 700 }}>✓</span> {f}
                    </div>
                  ))}
                </div>
                <Link href="/login" style={{ display: "block", textAlign: "center", background: p.featured ? "#fff" : "#0F6E56", color: p.featured ? "#0F6E56" : "#fff", padding: "12px 0", borderRadius: 10, fontSize: 15, fontWeight: 700, textDecoration: "none" }}>
                  Empezar ahora
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#0F6E56", padding: "5rem 3rem", textAlign: "center" }}>
        <h2 style={{ fontSize: 40, fontWeight: 800, color: "#fff", marginBottom: 16, letterSpacing: "-0.02em" }}>¿Listo para automatizar tu agencia?</h2>
        <p style={{ fontSize: 18, color: "#9FE1CB", marginBottom: 36 }}>Únete a los gestores que ya ahorran 3 horas al día con VivaHost.</p>
        <Link href="/login" style={{ background: "#fff", color: "#0F6E56", padding: "16px 36px", borderRadius: 12, fontSize: 16, fontWeight: 700, textDecoration: "none", display: "inline-block" }}>
          Crear mi asistente gratis →
        </Link>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "2rem 3rem", borderTop: "1px solid #C8DDD8", background: "#F2F7F5", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#0F6E56" }}>VivaHost</div>
        <div style={{ fontSize: 13, color: "#999" }}>© 2025 VivaHost · AI Guest Operations Manager · España</div>
        <div style={{ display: "flex", gap: 20 }}>
          <a href="#" style={{ fontSize: 13, color: "#999", textDecoration: "none" }}>Privacidad</a>
          <a href="#" style={{ fontSize: 13, color: "#999", textDecoration: "none" }}>Términos</a>
          <a href="#" style={{ fontSize: 13, color: "#999", textDecoration: "none" }}>Contacto</a>
        </div>
      </footer>
    </main>
  );
}