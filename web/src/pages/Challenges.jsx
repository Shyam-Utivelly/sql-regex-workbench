import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3, Search, Sparkles } from "lucide-react";
import { challenges } from "../data/challenges";

export default function Challenges() {
  const [track, setTrack] = useState("ALL");
  const [difficulty, setDifficulty] = useState("ALL");
  const [search, setSearch] = useState("");
  const completed = JSON.parse(localStorage.getItem("querylab-completed") || "[]");
  const filtered = useMemo(() => challenges.filter(c =>
    (track === "ALL" || c.track === track) &&
    (difficulty === "ALL" || c.difficulty === difficulty) &&
    `${c.title} ${c.tags.join(" ")}`.toLowerCase().includes(search.toLowerCase())
  ), [track, difficulty, search]);
  const done = completed.length;
  return <div className="page">
    <section className="hero"><div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> YOUR INTERACTIVE LEARNING SPACE</div><h1>Think in queries.<br/><span>Learn by doing.</span></h1><p>Build practical SQL and Regex skills with hands-on challenges, instant feedback, and a workspace made for experimentation.</p><div className="hero-actions"><a className="button button-primary" href="#challenge-list">Explore challenges <ArrowUpRight size={16}/></a><Link className="button button-ghost" to="/sandbox">Open playground</Link></div></div><div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="code-window"><div className="window-dots"><i/><i/><i/></div><div className="code-line"><b>SELECT</b> skills</div><div className="code-line muted">FROM your_future</div><div className="code-line"><b>WHERE</b> practice = true;</div><div className="code-result">✓  Growth returned 100%</div></div><div className="floating-chip chip-sql">SQL /</div><div className="floating-chip chip-regex">.* Regex</div></div></section>
    <section className="stats-grid"><div className="stat-card"><span>AVAILABLE CHALLENGES</span><strong>{challenges.length}</strong><small>Across two learning tracks</small></div><div className="stat-card"><span>COMPLETED</span><strong>{done}</strong><small>Challenges finished on this device</small></div><div className="stat-card"><span>OVERALL PROGRESS</span><strong>{Math.round(done/challenges.length*100)}%</strong><div className="progress-track"><i style={{width:`${done/challenges.length*100}%`}}/></div></div></section>
    <section id="challenge-list" className="challenge-section"><div className="section-heading"><div><div className="eyebrow">THE CURRICULUM</div><h2>Choose your next challenge</h2><p>Small exercises. Real skills. Measurable progress.</p></div><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search challenges..."/></div></div>
    <div className="filters"><div className="filter-group">{["ALL","SQL","REGEX"].map(x=><button key={x} onClick={()=>setTrack(x)} className={`filter ${track===x?"selected":""}`}>{x==="REGEX"?"Regex":x==="ALL"?"All tracks":x}</button>)}</div><select value={difficulty} onChange={e=>setDifficulty(e.target.value)}><option value="ALL">All difficulties</option><option value="BEGINNER">Beginner</option><option value="INTERMEDIATE">Intermediate</option><option value="ADVANCED">Advanced</option></select></div>
    <div className="challenge-grid">{filtered.map(c=><Link className="challenge-card" to={`/workbench/${c.id}`} key={c.id}><div className="card-top"><span className={`track-icon ${c.track.toLowerCase()}`}>{c.track==="SQL"?"SQL":" .* "}</span><span className={`difficulty ${c.difficulty.toLowerCase()}`}>{c.difficulty.toLowerCase()}</span></div><h3>{c.title}</h3><p>{c.prompt}</p><div className="tag-row">{c.tags.map(t=><span key={t}>{t}</span>)}</div><div className="card-footer"><span><Clock3 size={14}/>{c.time}</span><span className="start-link">{completed.includes(c.id)?"Practice again":"Start challenge"} <ArrowUpRight size={15}/></span></div></Link>)}</div>
    {filtered.length===0&&<div className="empty-state">No challenges match those filters.</div>}</section>
  </div>;
}
