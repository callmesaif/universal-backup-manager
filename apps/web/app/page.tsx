"use client";

import { useMemo, useState } from "react";
import {
  Activity, Archive, ArrowDownToLine, ArrowUpRight, Bell, Check,
  ChevronDown, CircleHelp, Clock3, Cloud, Database, Folder, Globe2,
  HardDrive, LayoutDashboard, LockKeyhole, MoreHorizontal, Plus,
  Search, Settings2, ShieldCheck, SlidersHorizontal, Sparkles,
  UploadCloud, Waypoints, X
} from "lucide-react";

type Site = {
  id: number;
  name: string;
  url: string;
  method: "WordPress Plugin" | "SFTP";
  status: "Connected" | "Pending setup";
  lastBackup: string;
};

const initialSites: Site[] = [
  { id: 1, name: "RaiLoversPK", url: "railovers.pk", method: "WordPress Plugin", status: "Pending setup", lastBackup: "—" },
  { id: 2, name: "Swaad Cafe", url: "swaadcafembdin.vercel.app", method: "SFTP", status: "Pending setup", lastBackup: "—" },
];

const navGroups = [
  { title: "WORKSPACE", items: [{ label: "Overview", icon: LayoutDashboard }, { label: "Websites", icon: Globe2 }, { label: "Backups", icon: Archive }, { label: "Activity logs", icon: Activity }] },
  { title: "MANAGE", items: [{ label: "Storage", icon: HardDrive }, { label: "Schedules", icon: Clock3 }, { label: "Security", icon: ShieldCheck }] }
];

export default function Home() {
  const [sites, setSites] = useState<Site[]>(initialSites);
  const [active, setActive] = useState("Overview");
  const [modal, setModal] = useState<"plugin" | "sftp" | null>(null);
  const [toast, setToast] = useState("");
  const [siteName, setSiteName] = useState("");
  const [siteUrl, setSiteUrl] = useState("");
  const [query, setQuery] = useState("");
  const [method, setMethod] = useState<"plugin" | "sftp">("plugin");

  const filteredSites = useMemo(() => sites.filter(s => (s.name + s.url).toLowerCase().includes(query.toLowerCase())), [sites, query]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  }

  function addSite(event: React.FormEvent) {
    event.preventDefault();
    if (!siteName.trim() || !siteUrl.trim()) return;
    const cleanUrl = siteUrl.replace(/^https?:\\/\\//, "").replace(/\\/$/, "");
    setSites(current => [...current, { id: Date.now(), name: siteName.trim(), url: cleanUrl, method: method === "plugin" ? "WordPress Plugin" : "SFTP", status: "Pending setup", lastBackup: "—" }]);
    setSiteName(""); setSiteUrl(""); setModal(null);
    notify("Website added to your local dashboard list. Connection verification is not implemented yet.");
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">U</div><div><div className="brand-name">UNIVERSAL BACKUP</div><div className="brand-sub">Manager workspace</div></div></div>
        {navGroups.map(group => <div key={group.title}><div className="nav-label">{group.title}</div>{group.items.map(item => <button key={item.label} className={`nav-item ${active === item.label ? "active" : ""}`} onClick={() => setActive(item.label)}><item.icon className="nav-icon" size={17}/><span>{item.label}</span></button>)}</div>)}
        <div className="nav-label">PREFERENCES</div>
        <button className={`nav-item ${active === "Settings" ? "active" : ""}`} onClick={() => setActive("Settings")}><Settings2 className="nav-icon" size={17}/><span>Settings</span></button>
        <button className={`nav-item ${active === "Help center" ? "active" : ""}`} onClick={() => setActive("Help center")}><CircleHelp className="nav-icon" size={17}/><span>Help center</span></button>
        <div className="nav-bottom">
          <div className="plan-card"><div className="plan-tag"><Sparkles size={12} style={{display:"inline",verticalAlign:"-2px"}}/> Free plan</div><p>Your workspace is ready. Connect a website to begin setting up protection.</p><button className="upgrade" onClick={() => notify("Premium plan options will be available in a future release.")}>Explore Premium <ArrowUpRight size={12} style={{display:"inline",verticalAlign:"-2px"}}/></button></div>
          <div className="profile"><div className="avatar">S</div><div><div className="profile-name">Workspace owner</div><div className="profile-role">Free workspace</div></div><MoreHorizontal size={16} style={{marginLeft:"auto",color:"#7e91a9"}}/></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><div className="eyebrow">YOUR WORKSPACE / {active.toUpperCase()}</div><h1>{active === "Overview" ? "Good to see you." : active}</h1><p className="subtitle">{active === "Overview" ? "A clear view of your websites and backup readiness." : "Manage your website protection workspace."}</p></div>
          <div className="actions"><button className="icon-button" aria-label="Notifications" onClick={() => notify("You're all caught up.")}><Bell size={16}/></button><button className="secondary-button" onClick={() => notify("Help documentation is coming soon.")}>Need help?</button><button className="primary-button" onClick={() => setModal("plugin")}><Plus size={15} style={{display:"inline",verticalAlign:"-3px"}}/> Add website</button></div>
        </header>

        {active === "Overview" || active === "Websites" ? <>
          <section className="stats">
            <div className="stat"><div className="stat-top"><span>Connected websites</span><Globe2 className="stat-icon" size={17}/></div><div className="stat-value">{sites.length}</div><div className="stat-note">Added to this workspace</div></div>
            <div className="stat"><div className="stat-top"><span>Verified connections</span><Waypoints className="stat-icon" size={17}/></div><div className="stat-value">0</div><div className="stat-note">Awaiting connection setup</div></div>
            <div className="stat"><div className="stat-top"><span>Successful backups</span><Database className="stat-icon" size={17}/></div><div className="stat-value">0</div><div className="stat-note">No backup jobs run yet</div></div>
            <div className="stat"><div className="stat-top"><span>Local storage used</span><HardDrive className="stat-icon" size={17}/></div><div className="stat-value">0 MB</div><div className="stat-note">No backup archives created</div></div>
          </section>

          <div className="content-grid">
            <section className="panel">
              <div className="panel-head"><div><div className="panel-title">Your websites</div><div className="panel-hint">Sites registered in this workspace</div></div><button className="text-link" onClick={() => setActive("Websites")}>Manage sites <ArrowUpRight size={12} style={{display:"inline"}}/></button></div>
              <div style={{display:"flex",gap:8,marginBottom:12}}><div style={{position:"relative",flex:1}}><Search size={14} style={{position:"absolute",left:10,top:11,color:"#71839a"}}/><input aria-label="Search websites" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search websites..." style={{width:"100%",background:"#0a1320",border:"1px solid var(--line)",borderRadius:8,padding:"9px 10px 9px 31px",color:"white",fontSize:11,outline:"none"}}/></div><button className="icon-button" onClick={()=>notify("Filters will be available with backup history.")}><SlidersHorizontal size={14}/></button></div>
              <div className="table-wrap"><table><thead><tr><th>Website</th><th>Connection</th><th>Last backup</th><th>Status</th></tr></thead><tbody>{filteredSites.map(site=><tr key={site.id}><td><div className="site"><div className="site-icon">{site.name.slice(0,1).toUpperCase()}</div><div>{site.name}<div className="muted">{site.url}</div></div></div></td><td>{site.method}</td><td>{site.lastBackup}</td><td><span className="badge pending">{site.status}</span></td></tr>)}{filteredSites.length===0&&<tr><td colSpan={4} style={{textAlign:"center",color:"var(--muted)"}}>No matching websites.</td></tr>}</tbody></table></div>
            </section>
            <section className="panel">
              <div className="panel-head"><div><div className="panel-title">Recent activity</div><div className="panel-hint">Latest workspace events</div></div><Activity size={16} color="#65dfb1"/></div>
              <div className="activity"><div className="activity-dot"/><div><div className="activity-title">Workspace initialized</div><div className="activity-time">Just now · Phase 1</div></div></div>
              <div className="activity"><div className="activity-dot" style={{background:"#77a9ff"}}/><div><div className="activity-title">Backup methods planned</div><div className="activity-time">WordPress plugin + SFTP</div></div></div>
              <div className="activity"><div className="activity-dot" style={{background:"#e8bd72"}}/><div><div className="activity-title">Backup engine not enabled</div><div className="activity-time">Available in a later phase</div></div></div>
              <div className="notice">Demo workspace data only. No live website connection or backup has been performed.</div>
            </section>
          </div>

          <section className="panel section">
            <div className="panel-head"><div><div className="panel-title">Connect a website</div><div className="panel-hint">Choose how you want to add your WordPress website.</div></div><LockKeyhole size={16} color="#65dfb1"/></div>
            <div className="connect-cards">
              <button className="connect-card" style={{textAlign:"left",color:"inherit",cursor:"pointer"}} onClick={()=>{setMethod("plugin");setModal("plugin")}}><div className="method-icon"><Waypoints size={17}/></div><strong>WordPress plugin</strong><span>Install our connector plugin and pair your website securely.</span></button>
              <button className="connect-card" style={{textAlign:"left",color:"inherit",cursor:"pointer"}} onClick={()=>{setMethod("sftp");setModal("sftp")}}><div className="method-icon"><Folder size={17}/></div><strong>FTP / SFTP</strong><span>Connect using server access and detect the WordPress root.</span></button>
            </div>
          </section>
        </> : <section className="panel" style={{padding:30,marginTop:20}}><div className="method-icon"><SlidersHorizontal size={18}/></div><h2 style={{fontFamily:"Manrope",fontSize:18,marginBottom:8}}>{active} workspace</h2><p style={{color:"var(--muted)",fontSize:12,lineHeight:1.7,maxWidth:560}}>This section is included in the Phase 1 navigation foundation. Its full workflows will be enabled as the corresponding product capabilities are implemented and tested.</p><button className="secondary-button" onClick={()=>setActive("Overview")}>Back to overview</button></section>}
      </main>

      {modal && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(null)}}><form className="modal" onSubmit={addSite}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"start"}}><div><div className="eyebrow">NEW WEBSITE CONNECTION</div><h2>{modal==="plugin"?"Connect with WordPress plugin":"Connect with FTP / SFTP"}</h2><p>Register the website in your workspace. Live connection verification will be enabled in the connection-engine phase.</p></div><button type="button" className="icon-button" onClick={()=>setModal(null)} aria-label="Close"><X size={15}/></button></div>
        <label>Website name</label><input required value={siteName} onChange={e=>setSiteName(e.target.value)} placeholder="e.g. My WordPress site"/>
        <label>Website URL</label><input required type="url" value={siteUrl} onChange={e=>setSiteUrl(e.target.value)} placeholder="https://example.com"/>
        {modal==="sftp"&&<div className="notice">SFTP credentials are deliberately not requested or stored in this UI yet. The secure credential vault and connection testing are still under development.</div>}
        <div className="modal-actions"><button type="button" className="secondary-button" onClick={()=>setModal(null)}>Cancel</button><button className="primary-button" type="submit">Add website</button></div>
      </form></div>}
      {toast&&<div className="toast"><Check size={14} style={{display:"inline",verticalAlign:"-3px",marginRight:7}}/>{toast}</div>}
    </div>
  );
}
