import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, matchPath, useLocation } from "react-router-dom";
import { Briefcase, KeyRound, LogOut, PanelLeft, Scale, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { casesApi } from "../services/cases";

const initials = (name = "") => name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

export default function PortalLayout() {
  const [collapsed, setCollapsed] = useState(() => window.innerWidth < 900);
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const detail = matchPath("/portal/cases/:id", pathname);
  const caseId = detail?.params.id;
  const [caseNo, setCaseNo] = useState("");

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    setCaseNo("");
    if (caseId) casesApi.get(caseId).then((c) => setCaseNo(c.caseNo)).catch(() => {});
  }, [caseId]);

  const crumbs = detail
    ? [{ label: "My cases", to: "/portal" }, { label: caseNo || "Case" }]
    : [{ label: pathname === "/portal/password" ? "Change password" : "My cases" }];

  return (
    <div className={`app ${collapsed ? "is-collapsed" : ""}`}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Scale size={20} /></div>
          <div>
            <div className="brand-name">LEX &amp; MARX</div>
            <div className="brand-sub">CLIENT PORTAL</div>
          </div>
        </div>
        <div className="nav-label">CLIENT ACCESS</div>
        <nav className="nav">
          <NavLink to="/portal" end onClick={() => window.innerWidth < 900 && setCollapsed(true)}
            className={({ isActive }) => `nav-item ${isActive || detail ? "active" : ""}`}>
            <Briefcase size={17} />
            <span>My cases</span>
          </NavLink>
          <NavLink to="/portal/password" onClick={() => window.innerWidth < 900 && setCollapsed(true)}
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
            <KeyRound size={17} />
            <span>Change password</span>
          </NavLink>
        </nav>
        <div className="sidebar-note">
          <ShieldCheck size={20} />
          <strong>Read-only client access</strong>
          <p>View your case status, upcoming hearing dates, orders and shared documents.</p>
        </div>
        <div className="sidebar-user">
          <div className="avatar">{initials(user?.name) || "CL"}</div>
          <div className="grow"><strong>{user?.name}</strong><span>Client portal</span></div>
          <button className="icon-btn light" onClick={logout} aria-label="Log out" title="Log out"><LogOut size={16} /></button>
        </div>
      </aside>
      <div className="main">
        <div className="topbar">
          <div className="crumbs">
            <button className="icon-btn" onClick={() => setCollapsed((v) => !v)} aria-label="Toggle sidebar"><PanelLeft size={17} /></button>
            <Link to="/portal">Portal</Link>
            {crumbs.map((c, i) => (
              <span key={i}><i>›</i>{c.to ? <Link to={c.to}>{c.label}</Link> : <b>{c.label}</b>}</span>
            ))}
          </div>
          <div className="private-tag"><ShieldCheck size={14} /> Client portal</div>
        </div>
        <main className="content"><Outlet /></main>
      </div>
    </div>
  );
}
