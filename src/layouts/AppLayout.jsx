import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(() => window.innerWidth < 900);
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className={`app ${collapsed ? "is-collapsed" : ""}`}>
      <Sidebar onNavigate={() => window.innerWidth < 900 && setCollapsed(true)} />
      <div className="main">
        <Topbar onToggle={() => setCollapsed((v) => !v)} />
        <main className="content"><Outlet /></main>
      </div>
    </div>
  );
}
