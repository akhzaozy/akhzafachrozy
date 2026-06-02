"use client"
import { useState, useEffect } from "react"
import { useStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import type { PortfolioData, Project, Experience, Contact } from "@/lib/data"

type Section = "dash"|"profile"|"projects"|"experience"|"skills"|"contact"

function toast(msg: string, err = false) {
  import("animejs").then(({ default: anime }) => {
    const existing = document.getElementById("adm-toast")
    const t = existing || document.createElement("div")
    if (!existing) { t.id = "adm-toast"; t.className = "toast"; document.body.appendChild(t) }
    t.textContent = msg
    t.className = "toast" + (err ? " err" : "")
    anime({ targets: t, translateY:[80,0], opacity:[0,1], duration:400, easing:"easeOutBack" })
    setTimeout(() => anime({ targets: t, translateY:[0,80], opacity:[0], duration:300, easing:"easeInQuad" }), 3000)
  })
}

export default function AdminPage() {
  const router = useRouter()
  const [authed, setAuthed] = useState(false)
  const [user, setUser] = useState("")
  const [pass, setPass] = useState("")
  const [sec, setSec] = useState<Section>("dash")
  const { data, setData, saveToDb, theme, toggleTheme } = useStore()

  async function saveDb() {
    const updatedData = {
      ...data,
      profile: {
        ...data.profile,
        name: fName,
        role: fRole,
        hdesc: fHdesc,
        photo: fPhoto,
        p1: fP1,
        p2: fP2,
        sp: fSp,
        se: fSe,
        sc: fSc,
      },
      contactTxt: {
        title: fCT,
        desc: fCD,
      }
    }
    
    setData(updatedData)

    try {
      const res = await fetch(`/api/portfolio?t=${Date.now()}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      })
      const ok = res.ok
      toast(ok ? "✅ Tersimpan ke database!" : "❌ Gagal simpan ke database!", !ok)
    } catch {
      toast("❌ Gagal simpan ke database!", true)
    }
  }

  // Forms
  const [fName,   setFName]   = useState(data?.profile?.name || "")
  const [fRole,   setFRole]   = useState(data?.profile?.role || "")
  const [fHdesc,  setFHdesc]  = useState(data?.profile?.hdesc || "")
  const [fP1,     setFP1]     = useState(data?.profile?.p1 || "")
  const [fP2,     setFP2]     = useState(data?.profile?.p2 || "")
  const [fSp,     setFSp]     = useState(data?.profile?.sp || "")
  const [fSe,     setFSe]     = useState(data?.profile?.se || "")
  const [fSc,     setFSc]     = useState(data?.profile?.sc || "")
  const [fPhoto,  setFPhoto]  = useState(data?.profile?.photo || "")
  const [uploading, setUploading] = useState(false)
  const [npTitle, setNpTitle] = useState("")
  const [npCat,   setNpCat]   = useState("")
  const [npDesc,  setNpDesc]  = useState("")
  const [npTags,  setNpTags]  = useState("")
  const [npIcon,  setNpIcon]  = useState("")
  const [npLink,  setNpLink]  = useState("")
  const [showNP,  setShowNP]  = useState(false)
  
  // Existing project editing states
  const [editingProjId, setEditingProjId] = useState<number | null>(null)
  const [epTitle, setEpTitle] = useState("")
  const [epCat,   setEpCat]   = useState("")
  const [epDesc,  setEpDesc]  = useState("")
  const [epTags,  setEpTags]  = useState("")
  const [epIcon,  setEpIcon]  = useState("")
  const [epLink,  setEpLink]  = useState("")
  const [neRole,  setNeRole]  = useState("")
  const [neCo,    setNeCo]    = useState("")
  const [neDate,  setNeDate]  = useState("")
  const [neDesc,  setNeDesc]  = useState("")
  const [showNE,  setShowNE]  = useState(false)
  const [newSkill,setNewSkill]= useState("")
  const [ncL,     setNcL]     = useState("")
  const [ncI,     setNcI]     = useState("")
  const [ncV,     setNcV]     = useState("")
  const [fCT,     setFCT]     = useState(data?.contactTxt?.title?.replace("\n"," ") || "")
  const [fCD,     setFCD]     = useState(data?.contactTxt?.desc || "")

  // Synchronize state when data loads from store API
  useEffect(() => {
    if (data) {
      setFName(data.profile?.name || "")
      setFRole(data.profile?.role || "")
      setFHdesc(data.profile?.hdesc || "")
      setFP1(data.profile?.p1 || "")
      setFP2(data.profile?.p2 || "")
      setFSp(data.profile?.sp || "")
      setFSe(data.profile?.se || "")
      setFSc(data.profile?.sc || "")
      setFPhoto(data.profile?.photo || "")
      setFCT(data.contactTxt?.title?.replace("\n"," ") || "")
      setFCD(data.contactTxt?.desc || "")
    }
  }, [data])

  function login() {
    if (user === "admin" && pass === "admin123") {
      import("animejs").then(({ default: anime }) => {
        anime({ targets: "#login-card", scale:[1,.95,1], duration:400, easing:"easeOutBack" })
        setTimeout(() => setAuthed(true), 400)
      })
    } else {
      import("animejs").then(({ default: anime }) =>
        anime({ targets: "#login-card", translateX:[-10,10,-8,8,-4,4,0], duration:500, easing:"easeOutElastic" })
      )
      toast("Username atau password salah!", true)
    }
  }

  function update(patch: Partial<PortfolioData>) {
    setData({ ...data, ...patch })
  }

  async function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const formData = new FormData()
    formData.append("file", file)
    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData
      })
      if (!res.ok) throw new Error("Upload failed")
      const d = await res.json()
      setFPhoto(d.url)
      toast("Foto berhasil diunggah! 📸")
    } catch {
      toast("Gagal mengunggah foto!", true)
    } finally {
      setUploading(false)
    }
  }

  function saveProfile()    { update({ profile:{ ...data.profile, name:fName, role:fRole, hdesc:fHdesc, photo:fPhoto } }); toast("Profil diperbarui! ✅") }
  function saveAbout()      { update({ profile:{ ...data.profile, p1:fP1, p2:fP2 } }); toast("Tentang saya diperbarui! ✅") }
  function saveStats()      { update({ profile:{ ...data.profile, sp:fSp, se:fSe, sc:fSc } }); toast("Statistik diperbarui! ✅") }
  function saveContactTxt() { update({ contactTxt:{ title:fCT, desc:fCD } }); toast("Teks kontak diperbarui! ✅") }

  function addProject() {
    if (!npTitle.trim()) { toast("Nama proyek wajib diisi!", true); return }
    const p: Project = { id:Date.now(), title:npTitle, cat:npCat||"Proyek", desc:npDesc, tags:npTags.split(",").map(t=>t.trim()).filter(Boolean), icon:npIcon||"💻", link:npLink }
    update({ projects: [...data.projects, p] })
    setNpTitle(""); setNpCat(""); setNpDesc(""); setNpTags(""); setNpIcon(""); setNpLink(""); setShowNP(false)
    toast("Proyek ditambahkan! 🚀 — Jangan lupa simpan ke DB")
  }
  function delProject(id: number) { update({ projects: data.projects.filter(p=>p.id!==id) }); toast("Proyek dihapus! — Jangan lupa simpan ke DB") }

  function startEditProject(p: Project) {
    setEditingProjId(p.id)
    setEpTitle(p.title)
    setEpCat(p.cat)
    setEpDesc(p.desc || "")
    setEpTags(p.tags ? p.tags.join(", ") : "")
    setEpIcon(p.icon || "💻")
    setEpLink(p.link || "")
  }

  function saveEditProject(id: number) {
    if (!epTitle.trim()) { toast("Nama proyek wajib diisi!", true); return }
    const updated = data.projects.map(p => {
      if (p.id === id) {
        return {
          ...p,
          title: epTitle,
          cat: epCat || "Proyek",
          desc: epDesc,
          tags: epTags.split(",").map(t=>t.trim()).filter(Boolean),
          icon: epIcon || "💻",
          link: epLink
        }
      }
      return p
    })
    update({ projects: updated })
    setEditingProjId(null)
    toast("Perubahan proyek diperbarui! ✅ — Jangan lupa simpan ke DB")
  }

  function addExp() {
    if (!neRole.trim()) { toast("Posisi wajib diisi!", true); return }
    const e: Experience = { id:Date.now(), role:neRole, company:neCo, date:neDate, desc:neDesc }
    update({ experience: [e, ...data.experience] })
    setNeRole(""); setNeCo(""); setNeDate(""); setNeDesc(""); setShowNE(false)
    toast("Pengalaman ditambahkan! 💼 — Jangan lupa simpan ke DB")
  }
  function delExp(id: number) { update({ experience: data.experience.filter(e=>e.id!==id) }); toast("Pengalaman dihapus!") }

  function addSkill() {
    if (!newSkill.trim() || data.skills.includes(newSkill.trim())) return
    update({ skills: [...data.skills, newSkill.trim()] }); setNewSkill(""); toast("Skill ditambahkan! ⚡")
  }
  function delSkill(i: number) { const s=[...data.skills]; s.splice(i,1); update({skills:s}); toast("Skill dihapus!") }

  function addContact() {
    if (!ncL.trim()) { toast("Platform wajib diisi!", true); return }
    const c: Contact = { id:Date.now(), label:ncL, icon:ncI||"📎", val:ncV }
    update({ contacts:[...data.contacts, c] }); setNcL(""); setNcI(""); setNcV(""); toast("Kontak ditambahkan! 📬")
  }
  function delContact(id: number) { update({ contacts: data.contacts.filter(c=>c.id!==id) }); toast("Kontak dihapus!") }

  if (!authed) return (
    <div className="login-page">
      <div style={{position:"absolute",width:400,height:400,borderRadius:"50%",background:"rgba(124,109,250,.12)",top:-100,right:-100,filter:"blur(60px)"}}/>
      <div style={{position:"absolute",width:300,height:300,borderRadius:"50%",background:"rgba(74,222,128,.08)",bottom:-80,left:-80,filter:"blur(60px)"}}/>
      <div className="login-card" id="login-card">
        <div className="login-logo">AF.</div>
        <h3 style={{fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:700,marginBottom:6}}>Masuk ke Admin Panel</h3>
        <p style={{color:"var(--text2)",fontSize:14,marginBottom:32}}>Kelola portofolio kamu dengan mudah</p>
        <label className="f-label">USERNAME</label>
        <input className="f-input" value={user} onChange={e=>setUser(e.target.value)} placeholder="admin" onKeyDown={e=>e.key==="Enter"&&login()} />
        <label className="f-label">PASSWORD</label>
        <input className="f-input" type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&login()} />
        <button className="btn-save" style={{width:"100%",marginTop:8}} onClick={login}>Masuk ke Dashboard →</button>
        <div className="login-hint">demo: admin / admin123</div>
        <div style={{marginTop:20,textAlign:"center"}}>
          <button onClick={()=>router.push("/")} style={{background:"none",border:"none",color:"var(--text3)",fontSize:13,cursor:"pointer",fontFamily:"'Space Grotesk',sans-serif"}}>← Kembali ke Portofolio</button>
        </div>
      </div>
    </div>
  )

  const navItems: { id:Section; label:string }[] = [
    {id:"dash",label:"📊 Dashboard"},
    {id:"profile",label:"👤 Profil & Hero"},
    {id:"projects",label:"🚀 Proyek"},
    {id:"experience",label:"💼 Pengalaman"},
    {id:"skills",label:"⚡ Skills"},
    {id:"contact",label:"📬 Kontak"},
  ]

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="sidebar-head">
          <div className="sidebar-logo">AF. Admin</div>
          <div className="sidebar-sub">Portfolio Manager v2</div>
        </div>
        <div className="sidebar-nav">
          <div className="s-sec">MENU UTAMA</div>
          {navItems.map(n => (
            <div key={n.id} className={`s-item ${sec===n.id?"active":""}`} onClick={()=>setSec(n.id)}>{n.label}</div>
          ))}
          <div className="s-sec">AKSI</div>
          <div className="s-item" onClick={()=>router.push("/")}>🌐 Lihat Portofolio</div>
          <div className="s-item" onClick={()=>{toggleTheme()}}>{theme==="dark"?"☀️ Light Mode":"🌙 Dark Mode"}</div>
          <div className="s-item" onClick={()=>setAuthed(false)}>🚪 Keluar</div>
        </div>
      </aside>

      <main className="admin-main">

        {/* DASHBOARD */}
        {sec==="dash" && (
          <div>
            <div className="admin-header">
              <h2>Dashboard 🚀</h2>
              <p>Selamat datang! Semua konten bisa dikelola dari sini.</p>
            </div>
            <div style={{marginBottom:28,display:"flex",gap:12,alignItems:"center"}}>
              <button className="btn-db" onClick={saveDb}>💾 Simpan Semua ke Database</button>
              <span style={{fontSize:12,color:"var(--text3)",fontFamily:"'JetBrains Mono',monospace"}}>Klik ini setelah semua perubahan selesai</span>
            </div>
            <div className="stat-grid">
              {[["PROYEK",data?.projects?.length || 0],["PENGALAMAN",data?.experience?.length || 0],["SKILLS",data?.skills?.length || 0],["KONTAK",data?.contacts?.length || 0]].map(([l,v])=>(
                <div key={String(l)} className="stat-card"><div className="stat-card-label">{l}</div><div className="stat-card-val">{v}</div></div>
              ))}
            </div>
            <div className="a-card">
              <div className="a-card-title">🛠 Quick Actions</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {[["👤 Edit Profil","Ubah nama & bio","profile"],["🚀 Tambah Proyek","Showcase proyek baru","projects"],["💼 Update Karier","Tambah pengalaman","experience"],["⚡ Manage Skills","Kelola teknologi","skills"]].map(([t,d,s])=>(
                  <div key={t} onClick={()=>setSec(s as Section)} style={{padding:16,background:"var(--bg3)",borderRadius:8,border:"1px solid var(--border)",cursor:"pointer"}}>
                    <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>{t}</div>
                    <div style={{fontSize:12,color:"var(--text3)"}}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PROFILE */}
        {sec==="profile" && (
          <div>
            <div className="admin-header"><h2>Profil & Hero</h2><p>Edit informasi utama yang tampil di halaman depan.</p></div>
            <div className="a-card">
              <div className="a-card-title">Info Utama</div>
              <div className="f-row">
                <div><label className="f-label">NAMA LENGKAP</label><input className="f-input" value={fName} onChange={e=>setFName(e.target.value)}/></div>
                <div><label className="f-label">ROLE</label><input className="f-input" value={fRole} onChange={e=>setFRole(e.target.value)}/></div>
              </div>
              <label className="f-label">DESKRIPSI HERO</label>
              <textarea className="f-input" value={fHdesc} onChange={e=>setFHdesc(e.target.value)} />
              
              <div style={{ marginBottom: 20 }}>
                <label className="f-label">FOTO PROFIL</label>
                <div style={{ display: "flex", gap: 16, alignItems: "center", background: "var(--bg3)", padding: 16, borderRadius: 8, border: "1px solid var(--border)" }}>
                  <div style={{ width: 60, height: 60, borderRadius: "50%", background: "var(--bg4)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--border2)", flexShrink: 0 }}>
                    {fPhoto ? <img src={fPhoto} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ fontSize: 24 }}>👨‍💻</span>}
                  </div>
                  <div style={{ flex: 1 }}>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: "none" }} id="photo-file-input" />
                    <button className="btn-add" style={{ padding: "8px 16px", fontSize: 13 }} onClick={() => document.getElementById("photo-file-input")?.click()} disabled={uploading}>
                      {uploading ? "Mengunggah..." : "Pilih & Unggah Foto 📸"}
                    </button>
                    <input className="f-input" style={{ marginTop: 8, marginBottom: 0, fontSize: 12 }} value={fPhoto} onChange={e=>setFPhoto(e.target.value)} placeholder="Atau masukkan URL foto langsung..." />
                  </div>
                </div>
              </div>

              <div style={{display:"flex",gap:10}}>
                <button className="btn-save" onClick={saveProfile}>Update ✓</button>
                <button className="btn-db" onClick={async()=>{saveProfile();await saveDb()}}>💾 Simpan ke DB</button>
              </div>
            </div>
            <div className="a-card">
              <div className="a-card-title">Tentang Saya</div>
              <label className="f-label">PARAGRAF 1</label><textarea className="f-input" value={fP1} onChange={e=>setFP1(e.target.value)} />
              <label className="f-label">PARAGRAF 2</label><textarea className="f-input" value={fP2} onChange={e=>setFP2(e.target.value)} />
              <div style={{display:"flex",gap:10}}>
                <button className="btn-save" onClick={saveAbout}>Update ✓</button>
                <button className="btn-db" onClick={async()=>{saveAbout();await saveDb()}}>💾 Simpan ke DB</button>
              </div>
            </div>
            <div className="a-card">
              <div className="a-card-title">Statistik</div>
              <div className="f-row">
                <div><label className="f-label">TOTAL PROYEK</label><input className="f-input" value={fSp} onChange={e=>setFSp(e.target.value)}/></div>
                <div><label className="f-label">TAHUN PENGALAMAN</label><input className="f-input" value={fSe} onChange={e=>setFSe(e.target.value)}/></div>
                <div><label className="f-label">KLIEN</label><input className="f-input" value={fSc} onChange={e=>setFSc(e.target.value)}/></div>
              </div>
              <div style={{display:"flex",gap:10}}>
                <button className="btn-save" onClick={saveStats}>Update ✓</button>
                <button className="btn-db" onClick={async()=>{saveStats();await saveDb()}}>💾 Simpan ke DB</button>
              </div>
            </div>
          </div>
        )}

        {/* PROJECTS */}
        {sec==="projects" && (
          <div>
            <div className="admin-header"><h2>Manajemen Proyek</h2><p>Tambah dan kelola proyek portofolio.</p></div>
            <div className="a-card">
              <div className="a-card-title">Tambah Proyek <button className="btn-add" onClick={()=>setShowNP(!showNP)}>+ Tambah Baru</button></div>
              {showNP && (
                <div style={{marginTop:16,paddingTop:16,borderTop:"1px solid var(--border)"}}>
                  <div className="f-row">
                    <div><label className="f-label">NAMA PROYEK</label><input className="f-input" value={npTitle} onChange={e=>setNpTitle(e.target.value)} placeholder="Nama proyek"/></div>
                    <div><label className="f-label">KATEGORI</label><input className="f-input" value={npCat} onChange={e=>setNpCat(e.target.value)} placeholder="Web App, SaaS..."/></div>
                  </div>
                  <label className="f-label">DESKRIPSI</label><textarea className="f-input" value={npDesc} onChange={e=>setNpDesc(e.target.value)} placeholder="Deskripsi singkat..."/>
                  
                  <div className="f-row" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 12 }}>
                    <div><label className="f-label">TEKNOLOGI (koma)</label><input className="f-input" value={npTags} onChange={e=>setNpTags(e.target.value)} placeholder="Next.js, React..."/></div>
                    <div><label className="f-label">EMOJI</label><input className="f-input" value={npIcon} onChange={e=>setNpIcon(e.target.value)} placeholder="🚀"/></div>
                    <div><label className="f-label">LINK PROYEK</label><input className="f-input" value={npLink} onChange={e=>setNpLink(e.target.value)} placeholder="github.com/... atau verly.akhza..."/></div>
                  </div>

                  <div style={{display:"flex",gap:10,marginTop:15}}>
                    <button className="btn-save" onClick={addProject}>Simpan Proyek</button>
                    <button className="btn-del" onClick={()=>setShowNP(false)}>Batal</button>
                  </div>
                </div>
              )}
            </div>
            <div className="a-card">
              <div className="a-card-title">Daftar Proyek</div>
              {data.projects.length === 0
                ? <div style={{color:"var(--text3)",fontSize:13,padding:16,textAlign:"center"}}>Belum ada proyek.</div>
                : data.projects.map(p => {
                    const isEditing = editingProjId === p.id;
                    return (
                      <div key={p.id} className="item-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 12 }}>
                        {isEditing ? (
                          /* Inline Edit Form */
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: "var(--accent)" }}>Edit Proyek: {p.title}</div>
                            <div className="f-row">
                              <div><label className="f-label">NAMA PROYEK</label><input className="f-input" value={epTitle} onChange={e=>setEpTitle(e.target.value)}/></div>
                              <div><label className="f-label">KATEGORI</label><input className="f-input" value={epCat} onChange={e=>setEpCat(e.target.value)}/></div>
                            </div>
                            <label className="f-label">DESKRIPSI</label>
                            <textarea className="f-input" value={epDesc} onChange={e=>setEpDesc(e.target.value)}/>
                            <div className="f-row" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 12 }}>
                              <div><label className="f-label">TEKNOLOGI (koma)</label><input className="f-input" value={epTags} onChange={e=>setEpTags(e.target.value)}/></div>
                              <div><label className="f-label">EMOJI</label><input className="f-input" value={epIcon} onChange={e=>setEpIcon(e.target.value)}/></div>
                              <div><label className="f-label">LINK PROYEK</label><input className="f-input" value={epLink} onChange={e=>setEpLink(e.target.value)} placeholder="github.com/... atau verly.akhza..."/></div>
                            </div>
                            <div style={{ display: "flex", gap: 10, marginTop: 15 }}>
                              <button className="btn-save" style={{ padding: "8px 16px" }} onClick={() => saveEditProject(p.id)}>Simpan Perubahan ✓</button>
                              <button className="btn-del" style={{ padding: "8px 16px" }} onClick={() => setEditingProjId(null)}>Batal</button>
                            </div>
                          </div>
                        ) : (
                          /* Standard Display Row */
                          <div style={{ display: "flex", alignItems: "center", width: "100%", gap: 14 }}>
                            <span style={{ fontSize: 28, flexShrink: 0 }}>{p.icon}</span>
                            <div style={{ flex: 1 }}>
                              <div className="item-title">{p.title}</div>
                              <div className="item-sub" style={{ color: "var(--text2)" }}>
                                {p.cat} • {p.tags.join(", ")}
                              </div>
                              {p.link && (
                                <div className="item-sub" style={{ color: "var(--accentc)", marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}>
                                  🔗 {p.link}
                                </div>
                              )}
                            </div>
                            <div style={{ display: "flex", gap: 8 }}>
                              <button className="btn-add" style={{ padding: "6px 12px", border: "1px solid rgba(129,140,248,0.25)", color: "var(--accent)" }} onClick={() => startEditProject(p)}>✏️ Edit</button>
                              <button className="btn-del" onClick={()=>delProject(p.id)}>🗑 Hapus</button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
              }
              <div style={{ marginTop: 24, borderTop: "1px solid var(--border)", paddingTop: 16 }}>
                <button className="btn-db" style={{ marginLeft: 0 }} onClick={saveDb}>💾 Simpan Perubahan Proyek ke DB</button>
              </div>
            </div>
          </div>
        )}

        {/* EXPERIENCE */}
        {sec==="experience" && (
          <div>
            <div className="admin-header"><h2>Pengalaman Kerja</h2><p>Kelola riwayat karier kamu.</p></div>
            <div className="a-card">
              <div className="a-card-title">Tambah Pengalaman <button className="btn-add" onClick={()=>setShowNE(!showNE)}>+ Tambah</button></div>
              {showNE && (
                <div style={{marginTop:16,paddingTop:16,borderTop:"1px solid var(--border)"}}>
                  <div className="f-row">
                    <div><label className="f-label">POSISI</label><input className="f-input" value={neRole} onChange={e=>setNeRole(e.target.value)} placeholder="Frontend Developer"/></div>
                    <div><label className="f-label">PERUSAHAAN</label><input className="f-input" value={neCo} onChange={e=>setNeCo(e.target.value)} placeholder="PT. Maju Jaya"/></div>
                  </div>
                  <label className="f-label">PERIODE</label><input className="f-input" value={neDate} onChange={e=>setNeDate(e.target.value)} placeholder="Jan 2023 – Sekarang"/>
                  <label className="f-label">DESKRIPSI</label><textarea className="f-input" value={neDesc} onChange={e=>setNeDesc(e.target.value)} />
                  <div style={{display:"flex",gap:10}}>
                    <button className="btn-save" onClick={addExp}>Simpan</button>
                    <button className="btn-del" onClick={()=>setShowNE(false)}>Batal</button>
                  </div>
                </div>
              )}
            </div>
            <div className="a-card">
              <div className="a-card-title">Riwayat</div>
              {data.experience.length === 0
                ? <div style={{color:"var(--text3)",fontSize:13,padding:16,textAlign:"center"}}>Belum ada data.</div>
                : data.experience.map(e => (
                  <div key={e.id} className="item-row">
                    <div style={{flex:1}}><div className="item-title">{e.role}</div><div className="item-sub">{e.company} • {e.date}</div></div>
                    <button className="btn-del" onClick={()=>delExp(e.id)}>🗑 Hapus</button>
                  </div>
                ))
              }
              <div style={{ marginTop: 24, borderTop: "1px solid var(--border)", paddingTop: 16 }}>
                <button className="btn-db" style={{ marginLeft: 0 }} onClick={saveDb}>💾 Simpan Perubahan Pengalaman ke DB</button>
              </div>
            </div>
          </div>
        )}

        {/* SKILLS */}
        {sec==="skills" && (
          <div>
            <div className="admin-header"><h2>Skills & Teknologi</h2><p>Kelola teknologi yang kamu kuasai.</p></div>
            <div className="a-card">
              <div className="a-card-title">Tambah Skill</div>
              <div style={{display:"flex",gap:12,alignItems:"flex-end"}}>
                <div style={{flex:1}}><label className="f-label">NAMA SKILL</label><input className="f-input" style={{marginBottom:0}} value={newSkill} onChange={e=>setNewSkill(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addSkill()} placeholder="Next.js, Python..."/></div>
                <button className="btn-save" onClick={addSkill}>+ Tambah</button>
              </div>
            </div>
            <div className="a-card">
              <div className="a-card-title">Semua Skills</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                {data.skills.map((s,i) => (
                  <div key={s} style={{display:"flex",alignItems:"center",gap:6,background:"var(--bg3)",border:"1px solid var(--border2)",padding:"7px 14px",borderRadius:6}}>
                    <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:"var(--text2)"}}>{s}</span>
                    <span onClick={()=>delSkill(i)} style={{cursor:"pointer",color:"#f87171",fontSize:16,marginLeft:4,lineHeight:1}}>×</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 24, borderTop: "1px solid var(--border)", paddingTop: 16 }}>
                <button className="btn-db" style={{ marginLeft: 0 }} onClick={saveDb}>💾 Simpan Perubahan Skill ke DB</button>
              </div>
            </div>
          </div>
        )}

        {/* CONTACT */}
        {sec==="contact" && (
          <div>
            <div className="admin-header"><h2>Info Kontak</h2><p>Kelola link sosial dan kontak.</p></div>
            <div className="a-card">
              <div className="a-card-title">Daftar Kontak</div>
              {data.contacts.map(c => (
                <div key={c.id} className="item-row">
                  <span style={{fontSize:24}}>{c.icon}</span>
                  <div style={{flex:1}}><div className="item-title">{c.label}</div><div className="item-sub">{c.val}</div></div>
                  <button className="btn-del" onClick={()=>delContact(c.id)}>🗑 Hapus</button>
                </div>
              ))}
              <div style={{borderTop:"1px solid var(--border)",marginTop:16,paddingTop:16}}>
                <div style={{fontSize:13,fontWeight:600,marginBottom:14}}>Tambah Kontak Baru</div>
                <div className="f-row">
                  <div><label className="f-label">PLATFORM</label><input className="f-input" value={ncL} onChange={e=>setNcL(e.target.value)} placeholder="GitHub, LinkedIn..."/></div>
                  <div><label className="f-label">EMOJI</label><input className="f-input" value={ncI} onChange={e=>setNcI(e.target.value)} placeholder="🐙" style={{maxWidth:80}}/></div>
                  <div><label className="f-label">NILAI / URL</label><input className="f-input" value={ncV} onChange={e=>setNcV(e.target.value)} placeholder="https://..."/></div>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="btn-save" onClick={addContact}>+ Tambah Kontak</button>
                  <button className="btn-db" style={{ marginLeft: 0 }} onClick={saveDb}>💾 Simpan ke DB</button>
                </div>
              </div>
            </div>
            <div className="a-card">
              <div className="a-card-title">Teks Halaman Kontak</div>
              <label className="f-label">JUDUL</label><input className="f-input" value={fCT} onChange={e=>setFCT(e.target.value)}/>
              <label className="f-label">DESKRIPSI</label><textarea className="f-input" value={fCD} onChange={e=>setFCD(e.target.value)} />
              <div style={{display:"flex",gap:10}}>
                <button className="btn-save" onClick={saveContactTxt}>Update ✓</button>
                <button className="btn-db" onClick={async()=>{saveContactTxt();await saveDb()}}>💾 Simpan ke DB</button>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  )
}
