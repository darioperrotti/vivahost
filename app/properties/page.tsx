"use client";
import { useState } from "react";
import Link from "next/link";

export default function NewProperty() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", address: "", checkin: "16:00", checkout: "11:00", parking: "", building: "",
    wifi: "", wifipass: "", access: "", accesscode: "", rules: "", emergency: "",
    restaurants: "", supermarkets: "", pharmacies: "", activities: "",
    tone: "professional", languages: ["es", "en"],
  });

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const fieldStyle = { width: "100%", padding: "10px 14px", border: "1px solid #ddd", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" as const, fontFamily: "inherit" };
  const labelStyle = { fontSize: 13, color: "#444", display: "block" as const, marginBottom: 6 };
  const rowStyle = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 };

  const steps = ["Agencia", "Propiedad", "Accesos", "Recomendaciones", "Asistente"];

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      {/* SIDEBAR */}
      <aside style={{ width: 220, background: "#0F6E56", flexShrink: 0 }}>
        <div style={{ padding: "1.25rem 1rem", borderBottom: "1px solid rgba(255,255,255,0.1)", fontSize: 18, fontWeight: 700, color: "#fff" }}>VivaHost</div>
        <nav style={{ padding: "0.75rem 0" }}>
          {[
            { label: "Dashboard", href: "/dashboard" },
            { label: "Propiedades", href: "/properties/new", active: true },
            { label: "Conversaciones", href: "#" },
            { label: "Cerraduras", href: "#" },
            { label: "Analytics", href: "#" },
            { label: "Configuración", href: "#" },
          ].map((item) => (
            <Link key={item.label} href={item.href} style={{ display: "block", padding: "8px 1rem", fontSize: 13, color: item.active ? "#fff" : "rgba(255,255,255,0.7)", background: item.active ? "rgba(255,255,255,0.15)" : "transparent", textDecoration: "none" }}>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* MAIN */}
      <main style={{ flex: 1, background: "#f9fafb" }}>
        <div style={{ padding: "1rem 1.5rem", background: "#fff", borderBottom: "1px solid #eee", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>Nueva propiedad</div>
          <Link href="/dashboard" style={{ fontSize: 13, color: "#666", textDecoration: "none" }}>← Volver</Link>
        </div>

        <div style={{ maxWidth: 640, margin: "2rem auto", padding: "0 1rem" }}>
          {/* PROGRESS */}
          <div style={{ display: "flex", alignItems: "center", marginBottom: 32 }}>
            {steps.map((s, i) => (
              <div key={s} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : 0 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: i + 1 < step ? "#0F6E56" : i + 1 === step ? "#0F6E56" : "#eee", color: i + 1 <= step ? "#fff" : "#999", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600 }}>
                    {i + 1 < step ? "✓" : i + 1}
                  </div>
                  <span style={{ fontSize: 11, color: i + 1 === step ? "#0F6E56" : "#999", whiteSpace: "nowrap" }}>{s}</span>
                </div>
                {i < steps.length - 1 && <div style={{ flex: 1, height: 1, background: i + 1 < step ? "#0F6E56" : "#eee", margin: "0 4px", marginBottom: 18 }}></div>}
              </div>
            ))}
          </div>

          {/* CARD */}
          <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 16, padding: "1.75rem" }}>

            {step === 1 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>Datos de la agencia</div>
                <div><label style={labelStyle}>Nombre de la agencia</label><input style={fieldStyle} value={form.name} onChange={e => update("name", e.target.value)} placeholder="Ej: Apartamentos Sol y Mar" /></div>
                <div style={rowStyle}>
                  <div><label style={labelStyle}>Email</label><input style={fieldStyle} type="email" placeholder="hola@agencia.com" /></div>
                  <div><label style={labelStyle}>Teléfono</label><input style={fieldStyle} placeholder="+34 600 000 000" /></div>
                </div>
                <div><label style={labelStyle}>Ciudad / Región</label><input style={fieldStyle} placeholder="Ej: Torremolinos, Costa del Sol" /></div>
              </div>
            )}

            {step === 2 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>Datos de la propiedad</div>
                <div><label style={labelStyle}>Nombre del apartamento</label><input style={fieldStyle} value={form.name} onChange={e => update("name", e.target.value)} placeholder="Ej: Apartamento Centro Barcelona" /></div>
                <div><label style={labelStyle}>Dirección completa</label><input style={fieldStyle} value={form.address} onChange={e => update("address", e.target.value)} placeholder="Calle, número, piso, ciudad" /></div>
                <div style={rowStyle}>
                  <div><label style={labelStyle}>Check-in</label><input style={fieldStyle} type="time" value={form.checkin} onChange={e => update("checkin", e.target.value)} /></div>
                  <div><label style={labelStyle}>Check-out</label><input style={fieldStyle} type="time" value={form.checkout} onChange={e => update("checkout", e.target.value)} /></div>
                </div>
                <div><label style={labelStyle}>Información de parking</label><textarea style={{ ...fieldStyle, minHeight: 80, resize: "vertical" }} value={form.parking} onChange={e => update("parking", e.target.value)} placeholder="Ej: Parking público a 200m, Calle Mayor. 12€/día." /></div>
                <div><label style={labelStyle}>Acceso al edificio</label><textarea style={{ ...fieldStyle, minHeight: 80, resize: "vertical" }} value={form.building} onChange={e => update("building", e.target.value)} placeholder="Ej: Portero automático, pulsar 3A. Ascensor a la derecha." /></div>
              </div>
            )}

            {step === 3 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>Accesos e información del huésped</div>
                <div style={rowStyle}>
                  <div><label style={labelStyle}>Nombre red WiFi</label><input style={fieldStyle} value={form.wifi} onChange={e => update("wifi", e.target.value)} placeholder="Ej: Apartamento_Sol" /></div>
                  <div><label style={labelStyle}>Contraseña WiFi</label><input style={fieldStyle} value={form.wifipass} onChange={e => update("wifipass", e.target.value)} placeholder="Contraseña" /></div>
                </div>
                <div><label style={labelStyle}>Instrucciones de acceso</label><textarea style={{ ...fieldStyle, minHeight: 80, resize: "vertical" }} value={form.access} onChange={e => update("access", e.target.value)} placeholder="Ej: Subir al 3º, puerta A. Código: 1234." /></div>
                <div><label style={labelStyle}>Normas de la casa</label><textarea style={{ ...fieldStyle, minHeight: 80, resize: "vertical" }} value={form.rules} onChange={e => update("rules", e.target.value)} placeholder="Ej: No fumar. Sin ruidos después de las 22h." /></div>
                <div><label style={labelStyle}>Contacto de emergencia</label><input style={fieldStyle} value={form.emergency} onChange={e => update("emergency", e.target.value)} placeholder="Ej: Carlos - +34 600 123 456 (24h)" /></div>
                <div>
                  <label style={labelStyle}>Integración Nuki (opcional)</label>
                  <input style={fieldStyle} placeholder="API Key de Nuki" />
                  <div style={{ fontSize: 12, color: "#999", marginTop: 4 }}>Si tenés Nuki, los accesos se envían automáticamente al confirmar reserva.</div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>Recomendaciones locales</div>
                <div><label style={labelStyle}>Restaurantes recomendados</label><textarea style={{ ...fieldStyle, minHeight: 80, resize: "vertical" }} value={form.restaurants} onChange={e => update("restaurants", e.target.value)} placeholder="Ej: La Boqueria (5 min), Bar del Pla (tapas)..." /></div>
                <div><label style={labelStyle}>Supermercados cercanos</label><textarea style={{ ...fieldStyle, minHeight: 80, resize: "vertical" }} value={form.supermarkets} onChange={e => update("supermarkets", e.target.value)} placeholder="Ej: Mercadona a 3 min, Carrefour en la esquina..." /></div>
                <div><label style={labelStyle}>Farmacias</label><textarea style={{ ...fieldStyle, minHeight: 80, resize: "vertical" }} value={form.pharmacies} onChange={e => update("pharmacies", e.target.value)} placeholder="Ej: Farmacia 24h C/ Urgell 12" /></div>
                <div><label style={labelStyle}>Actividades y atracciones</label><textarea style={{ ...fieldStyle, minHeight: 80, resize: "vertical" }} value={form.activities} onChange={e => update("activities", e.target.value)} placeholder="Ej: Playa a 3 min, Acuario a 15 min en bus..." /></div>
              </div>
            )}

            {step === 5 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>Configuración del asistente</div>
                <div>
                  <label style={labelStyle}>Tono del asistente</label>
                  <select style={fieldStyle} value={form.tone} onChange={e => update("tone", e.target.value)}>
                    <option value="professional">Profesional y formal</option>
                    <option value="friendly">Amigable y cercano</option>
                    <option value="luxury">Premium y exclusivo</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Idiomas</label>
                  <div style={{ display: "flex", gap: 8 }}>
                    {["Español", "Inglés", "Francés", "Alemán"].map((lang) => (
                      <div key={lang} style={{ padding: "6px 14px", borderRadius: 20, border: "1px solid #0F6E56", background: lang === "Español" || lang === "Inglés" ? "#E1F5EE" : "#fff", color: "#0F6E56", fontSize: 13, cursor: "pointer" }}>{lang}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Teléfono de escalado (urgencias)</label>
                  <input style={fieldStyle} placeholder="+34 600 000 000" />
                  <div style={{ fontSize: 12, color: "#999", marginTop: 4 }}>El asistente derivará aquí las emergencias que no pueda resolver.</div>
                </div>
                <div style={{ background: "#E1F5EE", borderRadius: 10, padding: "1rem", fontSize: 13, color: "#0F6E56" }}>
                  ✅ Tu asistente está listo para configurarse. Al guardar generaremos el widget embebible para tu web.
                </div>
              </div>
            )}
          </div>

          {/* BOTONES */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
            {step > 1
              ? <button onClick={() => setStep(s => s - 1)} style={{ padding: "10px 24px", border: "1px solid #ddd", borderRadius: 8, background: "#fff", fontSize: 14, cursor: "pointer" }}>← Atrás</button>
              : <div />
            }
            {step < 5
              ? <button onClick={() => setStep(s => s + 1)} style={{ padding: "10px 24px", background: "#0F6E56", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Siguiente →</button>
              : <button onClick={() => window.location.href = "/dashboard"} style={{ padding: "10px 24px", background: "#0F6E56", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>✅ Crear asistente</button>
            }
          </div>
        </div>
      </main>
    </div>
  );
}