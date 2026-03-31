"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

const APP_NAME = "Satellite Orbital Predictor";
const TAGLINE = "AI-powered orbital predictions & conjunction collision warnings";
const ACCENT = "hsl(120, 70%, 45%)";
const ACCENT_MID = "hsl(120, 60%, 35%)";

export default function SatelliteOrbitPage() {
  const [satName, setSatName] = useState("");
  const [semiMajorAxis, setSemiMajorAxis] = useState("");
  const [eccentricity, setEccentricity] = useState("");
  const [inclination, setInclination] = useState("");
  const [raan, setRaan] = useState("");
  const [argPerigee, setArgPerigee] = useState("");
  const [meanAnomaly, setMeanAnomaly] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!semiMajorAxis || !inclination) { setOutput("⚠️ Please fill in semi-major axis and inclination."); return; }
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an expert orbital mechanics engineer and space situational awareness analyst. Analyze the following satellite orbital parameters and generate orbital predictions and conjunction (collision warning) analysis.

**Satellite Parameters:**
- Name/ID: ${satName || "Unnamed satellite"}
- Semi-Major Axis (km): ${semiMajorAxis}
- Eccentricity: ${eccentricity || "0 (assumed circular)"}
- Inclination (°): ${inclination}
- RAAN / Longitude of Ascending Node (°): ${raan || "Unknown"}
- Argument of Perigee (°): ${argPerigee || "Unknown"}
- Mean Anomaly at Epoch (°): ${meanAnomaly || "Unknown"}

Please provide:

## 🛰️ Orbital Classification
Classify this orbit (LEO, MEO, GEO, HEO) and describe its orbital regime. Estimate orbital period using Kepler's third law.

## 📐 Orbital Geometry
Describe the orbital path relative to Earth's surface, including coverage regions and revisit frequency. Discuss the argument of perigee implications for ground track shape if eccentricity is provided.

## 🔄 Conjunction Analysis
Generate a realistic conjunction (close approach) analysis including:
- Estimated debris density in this orbital region (LEO congestion, GEO arc, etc.)
- Typical miss distances for conjunction alerts (km-scale)
- Probability of conjunction based on orbital altitude and eccentricity
- Historical collision events in similar orbital regimes (Iridium-Cosmos, Fengyun-1C)

## ⚠️ Collision Warning Assessment
Provide a collision avoidance assessment covering:
- Recommended screening thresholds (Pc > 10⁻⁴ for maneuvers)
- Delta-V cost of typical avoidance maneuvers at this altitude
- Operational impact (fuel budget, mission interruption)
- Conjunction prediction uncertainty (positional uncertainty grows with time)

## 🛰️ Orbital Lifetime
Estimate atmospheric drag effects, especially if in LEO. Provide reentry timeline estimate or GEO graveyard orbit delta-V requirement.

## 📡 Coverage & Mission Utility
Discuss which ground stations and mission types this orbit supports.

## 📋 Plain-Language Summary`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No response received.");
    } catch { setOutput("❌ Error generating analysis. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #111 0%, #0a0a0a 50%, #111 100%)", color: "#e5e7eb", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <header style={{ borderBottom: `1px solid ${ACCENT}33`, padding: "1.5rem 2rem", background: "rgba(0,0,0,0.4)", backdropFilter: "blur(12px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: ACCENT, boxShadow: `0 0 12px ${ACCENT}` }} />
            <span style={{ color: ACCENT, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>AI x Astronomy</span>
          </div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginTop: "0.5rem", color: "#f9fafb", letterSpacing: "-0.02em" }}>{APP_NAME}</h1>
          <p style={{ color: "#9ca3af", fontSize: "0.9rem", marginTop: "0.25rem" }}>{TAGLINE}</p>
        </div>
      </header>
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem" }}>
        <div style={{ height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${ACCENT_MID}, ${ACCENT}, ${ACCENT_MID})`, marginBottom: "2rem" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          <div>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#f3f4f6", marginBottom: "1.25rem" }}>Orbital Elements</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={labelStyle}>Satellite Name/ID</label>
                  <input type="text" value={satName} onChange={(e) => setSatName(e.target.value)} placeholder="e.g., Starlink-1234, ISS, Landsat-9" style={inputStyle} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                  <div>
                    <label style={labelStyle}>Semi-Major Axis (km) *</label>
                    <input type="text" value={semiMajorAxis} onChange={(e) => setSemiMajorAxis(e.target.value)} placeholder="e.g., 6778 (ISS), 42164 (GEO)" style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Eccentricity *</label>
                    <input type="text" value={eccentricity} onChange={(e) => setEccentricity(e.target.value)} placeholder="e.g., 0, 0.001, 0.7" style={inputStyle} />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                  <div>
                    <label style={labelStyle}>Inclination (°) *</label>
                    <input type="text" value={inclination} onChange={(e) => setInclination(e.target.value)} placeholder="e.g., 51.6 (ISS), 0 (GEO)" style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>RAAN (°)</label>
                    <input type="text" value={raan} onChange={(e) => setRaan(e.target.value)} placeholder="e.g., 0–360" style={inputStyle} />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                  <div>
                    <label style={labelStyle}>Arg. of Perigee (°)</label>
                    <input type="text" value={argPerigee} onChange={(e) => setArgPerigee(e.target.value)} placeholder="e.g., 0–360" style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Mean Anomaly (°)</label>
                    <input type="text" value={meanAnomaly} onChange={(e) => setMeanAnomaly(e.target.value)} placeholder="e.g., 0–360" style={inputStyle} />
                  </div>
                </div>
                <button onClick={handleGenerate} disabled={loading} style={{ ...buttonStyle, background: loading ? "rgba(20,120,0,0.3)" : ACCENT, cursor: loading ? "not-allowed" : "pointer", boxShadow: loading ? "none" : `0 0 20px ${ACCENT}55` }}>
                  {loading ? "⏳ Predicting..." : "🛰️ Predict Orbit & Conjunctions"}
                </button>
              </div>
            </div>
            <div style={{ marginTop: "1rem", background: "rgba(20,120,0,0.05)", border: `1px solid ${ACCENT}22`, borderRadius: 12, padding: "1rem 1.25rem" }}>
              <p style={{ fontSize: "0.78rem", color: "#9ca3af", lineHeight: 1.6 }}>
                <span style={{ color: ACCENT, fontWeight: 600 }}>💡 Info:</span> Orbital elements follow the TLE (Two-Line Element) format used by NORAD and SpaceTrack. Semi-major axis of 6778 km ≈ 400 km altitude (ISS orbit). GEO = ~42,164 km.
              </p>
            </div>
          </div>
          <div>
            {output ? (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.75rem", minHeight: 400 }}>
                <h2 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#d1d5db", marginBottom: "1.25rem" }}>Orbital Prediction</h2>
                <div style={{ color: "#d1d5db", fontSize: "0.875rem", lineHeight: 1.75, overflowY: "auto", maxHeight: "calc(100vh - 380px)" }}>
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: "1.75rem", minHeight: 400, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", border: `2px solid ${ACCENT}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}>🛰️</div>
                <p style={{ color: "#6b7280", fontSize: "0.875rem", textAlign: "center" }}>Enter orbital elements<br /><strong style={{ color: "#9ca3af" }}>to generate predictions</strong></p>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer style={{ borderTop: `1px solid ${ACCENT}22`, padding: "1.25rem 2rem", textAlign: "center", color: "#4b5563", fontSize: "0.75rem", marginTop: "2rem" }}>AI x Astronomy · Cycle 67 · Powered by DeepSeek · For educational and research purposes</footer>
    </div>
  );
}

const labelStyle: React.CSSProperties = { display: "block", fontSize: "0.75rem", fontWeight: 600, color: "#9ca3af", marginBottom: "0.35rem", letterSpacing: "0.04em", textTransform: "uppercase" };
const inputStyle: React.CSSProperties = { width: "100%", padding: "0.6rem 0.85rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#f3f4f6", fontSize: "0.875rem", outline: "none", boxSizing: "border-box" };
const buttonStyle: React.CSSProperties = { width: "100%", padding: "0.75rem 1rem", borderRadius: 10, border: "none", color: "#fff", fontSize: "0.875rem", fontWeight: 700, transition: "all 0.2s", marginTop: "0.5rem" };
