"use client"
import { useEffect, useState } from "react"
import { useStore } from "@/lib/store"

export default function Projects() {
  const { data } = useStore()
  const [selectedProj, setSelectedProj] = useState<any | null>(null)
  const [previewMode, setPreviewMode] = useState<"iframe" | "direct">("iframe")

  useEffect(() => {
    if (selectedProj) {
      setPreviewMode(selectedProj.link && selectedProj.link.includes("github.com") ? "direct" : "iframe")
    }
  }, [selectedProj])

  useEffect(() => {
    import("animejs").then(({ default: anime }) => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return
          anime({ targets: e.target, opacity:[0,1], translateY:[40,0], duration:700, easing:"easeOutExpo" })
          obs.unobserve(e.target)
        })
      }, { threshold: .1 })
      document.querySelectorAll("#projects .reveal").forEach(el => obs.observe(el))
    })
  }, [data.projects])

  return (
    <>
      <section id="projects">
        <div className="s-tag reveal">PROYEK UNGGULAN</div>
        <h2 className="s-title reveal">Project<br/>Terbaik Saya</h2>
        <div className="s-bar reveal" />
        <div className="proj-grid">
          {data.projects.map(p => (
            <div key={p.id} className="proj-card reveal" onClick={() => setSelectedProj(p)}>
              <div className="proj-thumb">
                <span style={{fontSize:52}}>{p.icon || "💻"}</span>
                <div className="proj-badge">{p.cat}</div>
              </div>
              <div className="proj-body">
                <div className="proj-title">{p.title}</div>
                <div className="proj-desc">{p.desc}</div>
                <div className="proj-tags">
                  {p.tags.map(t => <span key={t} className="proj-tag">{t}</span>)}
                </div>
              </div>
              {p.link && <div className="proj-arrow">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Project Details Modal Popup with Live Iframe Web Viewer or GitHub Fallback */}
      {selectedProj && (
        <div className="modal-overlay" onClick={() => setSelectedProj(null)}>
          <div
            className={`modal-content ${selectedProj.link ? "has-link" : ""}`}
            onClick={e => e.stopPropagation()}
          >
            <button className="modal-close" onClick={() => setSelectedProj(null)}>×</button>
            
            {/* Left/Detail Column */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                  <span style={{ fontSize: "38px" }}>{selectedProj.icon || "💻"}</span>
                  <div className="modal-badge" style={{ marginBottom: 0 }}>{selectedProj.cat}</div>
                </div>
                <h3 className="modal-title" style={{ textAlign: "left", fontSize: "24px", marginBottom: "12px" }}>{selectedProj.title}</h3>
                <p className="modal-desc" style={{ textAlign: "left", fontSize: "14px", lineHeight: "1.7", marginBottom: "20px" }}>{selectedProj.desc}</p>
                <div className="modal-tags" style={{ justifyContent: "flex-start", gap: "6px" }}>
                  {selectedProj.tags.map((t: string) => (
                    <span key={t} className="modal-tag">{t}</span>
                  ))}
                </div>
              </div>
              
              {selectedProj.link && (
                <div style={{ marginTop: "24px" }}>
                  <a
                    href={selectedProj.link.startsWith("http") ? selectedProj.link : `https://${selectedProj.link}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-s"
                    style={{ textDecoration: "none", fontSize: "12px", padding: "10px 18px", display: "inline-flex", cursor: "auto" }}
                  >
                    ↗️ Buka di Tab Baru
                  </a>
                </div>
              )}
            </div>

            {/* Right/Iframe Preview Column */}
            {selectedProj.link && (
              <div className="modal-preview-panel" style={{
                position: "relative",
                background: "#030312",
                border: "1px solid var(--border2)",
                borderRadius: "12px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                minHeight: "450px"
              }}>
                {/* Header bar with Browser Tabs */}
                <div style={{
                  height: "40px",
                  background: "rgba(13,13,40,0.9)",
                  borderBottom: "1px solid var(--border2)",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: "0 14px",
                  justifyContent: "space-between",
                  fontSize: "11px",
                  fontFamily: "'JetBrains Mono', monospace"
                }}>
                  {/* Left: Window Dots and Tabs */}
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", height: "100%" }}>
                    <div style={{ display: "flex", gap: "6px", marginRight: "10px", paddingBottom: "10px" }}>
                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ef4444" }} />
                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#fbbf24" }} />
                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10b981" }} />
                    </div>
                    
                    {/* Tab 1: Live Iframe Preview (Hidden for GitHub repos) */}
                    {!selectedProj.link.includes("github.com") && (
                      <div
                        onClick={() => setPreviewMode("iframe")}
                        style={{
                          padding: "6px 14px",
                          background: previewMode === "iframe" ? "var(--bg3)" : "transparent",
                          border: previewMode === "iframe" ? "1px solid var(--border2)" : "1px solid transparent",
                          borderBottom: "none",
                          borderTopLeftRadius: "6px",
                          borderTopRightRadius: "6px",
                          color: previewMode === "iframe" ? "var(--accentc)" : "var(--text3)",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          fontSize: "10px",
                          fontWeight: 600,
                          transition: "all 0.2s"
                        }}
                      >
                        🌐 Live Preview
                      </div>
                    )}
                    
                    {/* Tab 2: Direct Access Link */}
                    <div
                      onClick={() => setPreviewMode("direct")}
                      style={{
                        padding: "6px 14px",
                        background: previewMode === "direct" || selectedProj.link.includes("github.com") ? "var(--bg3)" : "transparent",
                        border: previewMode === "direct" || selectedProj.link.includes("github.com") ? "1px solid var(--border2)" : "1px solid transparent",
                        borderBottom: "none",
                        borderTopLeftRadius: "6px",
                        borderTopRightRadius: "6px",
                        color: previewMode === "direct" || selectedProj.link.includes("github.com") ? "var(--accenty)" : "var(--text3)",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "10px",
                        fontWeight: 600,
                        transition: "all 0.2s"
                      }}
                    >
                      🚀 Direct Access
                    </div>
                  </div>
                  
                  {/* Right: Mode Indicator */}
                  <div style={{
                    fontSize: "9px",
                    color: "var(--text3)",
                    paddingBottom: "10px",
                    letterSpacing: "0.05em"
                  }}>
                    {selectedProj.link.includes("github.com") ? "GITHUB_REPO.SYS" : "LIVE_PREVIEW.SYS"}
                  </div>
                </div>

                {/* Conditional Rendering based on GitHub URL or selected Preview Mode */}
                {selectedProj.link.includes("github.com") ? (
                  /* Custom Space GitHub Repo Panel */
                  <div style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "32px",
                    textAlign: "center",
                    background: "radial-gradient(circle at center, rgba(129,140,248,0.08) 0%, rgba(3,3,20,0.6) 80%)"
                  }}>
                    {/* Glowing Github silhouette icon */}
                    <div style={{ fontSize: "56px", marginBottom: "14px", filter: "drop-shadow(0 0 12px var(--accent))" }}>🐙</div>
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "12px",
                      color: "var(--accentc)",
                      marginBottom: "12px",
                      letterSpacing: "0.05em"
                    }}>
                      GITHUB_REPOSITORY_DETECTED
                    </div>
                    <div style={{
                      fontSize: "13px",
                      color: "var(--text2)",
                      lineHeight: "1.6",
                      maxWidth: "340px",
                      marginBottom: "24px"
                    }}>
                      Layanan GitHub melarang penayangan langsung (*iframe*) demi keamanan browser Anda. Silakan clone kode atau buka langsung halaman web repository.
                    </div>
                    
                    {/* Simulated terminal clone command */}
                    <div style={{
                      background: "rgba(0,0,0,0.6)",
                      border: "1px solid var(--border2)",
                      borderRadius: "8px",
                      padding: "12px 16px",
                      width: "100%",
                      maxWidth: "360px",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "11px",
                      color: "var(--accentg)",
                      textAlign: "left",
                      marginBottom: "28px",
                      boxShadow: "inset 0 0 10px rgba(0,0,0,0.8)"
                    }}>
                      <span style={{ color: "var(--text3)" }}>$</span> git clone https://{selectedProj.link.replace("https://", "").replace("http://", "")}
                    </div>

                    <a
                      href={selectedProj.link.startsWith("http") ? selectedProj.link : `https://${selectedProj.link}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-p"
                      style={{ textDecoration: "none", display: "inline-flex", cursor: "auto", fontSize: "13px", padding: "12px 28px" }}
                    >
                      🚀 Buka Repository GitHub →
                    </a>
                  </div>
                ) : previewMode === "direct" ? (
                  /* Custom Space Direct Access Hub Panel */
                  <div style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "32px",
                    textAlign: "center",
                    background: "radial-gradient(circle at center, rgba(6,182,212,0.08) 0%, rgba(3,3,20,0.6) 80%)"
                  }}>
                    {/* Glowing globe icon */}
                    <div style={{ fontSize: "56px", marginBottom: "14px", filter: "drop-shadow(0 0 12px var(--accentc))" }}>🌐</div>
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "12px",
                      color: "var(--accentc)",
                      marginBottom: "12px",
                      letterSpacing: "0.05em"
                    }}>
                      DIRECT_CONNECTION_RECOMMENDED
                    </div>
                    <div style={{
                      fontSize: "13px",
                      color: "var(--text2)",
                      lineHeight: "1.6",
                      maxWidth: "360px",
                      marginBottom: "24px"
                    }}>
                      Website ini memiliki aturan keamanan ketat (*X-Frame-Options*) yang melarang pratinjau langsung di dalam bingkai (iframe). Silakan buka secara langsung.
                    </div>
                    
                    {/* Glowing Link Display */}
                    <div style={{
                      background: "rgba(0,0,0,0.6)",
                      border: "1px solid var(--border2)",
                      borderRadius: "8px",
                      padding: "12px 16px",
                      width: "100%",
                      maxWidth: "360px",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "12px",
                      color: "var(--accenty)",
                      textAlign: "center",
                      marginBottom: "28px",
                      boxShadow: "inset 0 0 10px rgba(0,0,0,0.8)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap"
                    }}>
                      {selectedProj.link}
                    </div>

                    <a
                      href={selectedProj.link.startsWith("http") ? selectedProj.link : `https://${selectedProj.link}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-p"
                      style={{ textDecoration: "none", display: "inline-flex", cursor: "auto", fontSize: "13px", padding: "12px 28px" }}
                    >
                      🚀 Kunjungi Website Langsung →
                    </a>
                  </div>
                ) : (
                  /* Standard Live Website Iframe + Floating Connection Warning Card */
                  <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", height: "100%" }}>
                    <iframe
                      src={selectedProj.link.startsWith("http") ? selectedProj.link : `https://${selectedProj.link}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        border: "none",
                        flex: 1,
                        background: "#ffffff"
                      }}
                      title={selectedProj.title}
                    />
                    
                    {/* Floating Helper Pill for Connection Refused Fallback */}
                    <div style={{
                      position: "absolute",
                      bottom: "16px",
                      left: "16px",
                      right: "16px",
                      background: "rgba(10, 10, 30, 0.92)",
                      border: "1px solid rgba(129, 140, 248, 0.25)",
                      borderRadius: "10px",
                      padding: "10px 16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.6), 0 0 15px rgba(129, 140, 248, 0.15)",
                      backdropFilter: "blur(12px)",
                      zIndex: 10
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ fontSize: "16px" }}>⚠️</span>
                        <div style={{ fontSize: "11px", color: "var(--text)", lineHeight: "1.4" }}>
                          <span style={{ color: "var(--accenty)", fontWeight: 700 }}>Koneksi Ditolak / Refused?</span> Beberapa situs memblokir bingkai pratinjau.
                        </div>
                      </div>
                      <a
                        href={selectedProj.link.startsWith("http") ? selectedProj.link : `https://${selectedProj.link}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-p"
                        style={{
                          textDecoration: "none",
                          fontSize: "11px",
                          padding: "6px 14px",
                          borderRadius: "6px",
                          background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                          boxShadow: "0 4px 12px rgba(79,70,229,0.3)",
                          whiteSpace: "nowrap",
                          cursor: "auto",
                          display: "inline-flex",
                          alignItems: "center"
                        }}
                      >
                        Buka Langsung 🚀
                      </a>
                    </div>
                  </div>
                )}

                {/* Disclaimer */}
                <div style={{
                  padding: "8px 12px",
                  fontSize: "10px",
                  color: "var(--text3)",
                  borderTop: "1px solid var(--border)",
                  background: "rgba(3,3,20,0.85)"
                }}>
                  💡 Hubungi link di samping jika situs membatasi muat di dalam frame.
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
