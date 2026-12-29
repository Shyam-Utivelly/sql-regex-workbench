import { NavLink, Route, Routes, Navigate } from "react-router-dom";
import { BookOpen, Code2, FlaskConical, ChartNoAxesCombined, Database, Braces } from "lucide-react";
import Challenges from "./pages/Challenges";
import Workbench from "./pages/Workbench";
import Sandbox from "./pages/Sandbox";
import Profile from "./pages/Profile";

const links = [
  { to: "/challenges", label: "Challenges", icon: BookOpen },
  { to: "/sandbox", label: "Sandbox", icon: FlaskConical },
  { to: "/profile", label: "My progress", icon: ChartNoAxesCombined }
];

export default function App() {
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Code2 size={22}/></div><span>query<span className="brand-accent">lab</span></span></div>
      <div className="workspace-label">LEARNING SPACE</div>
      <nav>{links.map(({to,label,icon:Icon}) => <NavLink key={to} to={to} className={({isActive}) => `nav-link ${isActive ? "active" : ""}`}><Icon size={18}/>{label}</NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="mini-card"><div className="mini-icon"><Database size={17}/></div><div><strong>Practice makes progress</strong><small>One challenge at a time.</small></div></div><div className="user-chip"><div className="avatar">QL</div><div><strong>Guest learner</strong><small>Local practice mode</small></div></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div><span className="topbar-kicker">QUERYLAB / LEARN</span><span className="topbar-title">Interactive practice</span></div><div className="status-pill"><span/> Engines run locally</div></header>
      <div className="page-wrap"><Routes><Route path="/" element={<Navigate to="/challenges" replace/>}/><Route path="/challenges" element={<Challenges/>}/><Route path="/workbench/:challengeId" element={<Workbench/>}/><Route path="/sandbox" element={<Sandbox/>}/><Route path="/profile" element={<Profile/>}/><Route path="*" element={<Navigate to="/challenges" replace/>}/></Routes></div>
    </main>
  </div>;
}
