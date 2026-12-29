import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { ArrowLeft, Play, Send, CheckCircle2, AlertCircle, RotateCcw } from "lucide-react";
import { challenges } from "../data/challenges";
import { executeSql } from "../utils/executeSql";
import { executeRegex } from "../utils/executeRegex";
import ResultTable from "../components/ResultTable";

function highlightText(text, matches) {
  const pieces = []; let cursor = 0;
  matches.forEach((m, i) => {
    if (m.index > cursor) pieces.push(<span key={`t${i}`}>{text.slice(cursor,m.index)}</span>);
    pieces.push(<mark className="regex-match" key={`m${i}`} title={`Match ${i+1}`}>{m.value || "∅"}</mark>);
    cursor = m.end;
  });
  if (cursor < text.length) pieces.push(<span key="tail">{text.slice(cursor)}</span>);
  return pieces;
}

export default function Workbench() {
  const { challengeId } = useParams();
  const challenge = challenges.find(c=>c.id===challengeId);
  const [code,setCode] = useState(challenge?.starterCode || "");
  const [result,setResult] = useState(null);
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("");
  const [tab,setTab] = useState("output");
  const [flags,setFlags] = useState(challenge?.flags || "g");
  const [sample,setSample] = useState(challenge?.sampleText || "");
  const [submitted,setSubmitted] = useState(false);
  const isSql = challenge?.track==="SQL";
  const language = isSql ? "sql" : "javascript";
  const passed = useMemo(()=>{
    if (!result?.success) return false;
    if (isSql) return JSON.stringify(result.results?.[0]?.values || []) === JSON.stringify((challenge.expected||[]).map(row=>Object.values(row)));
    return JSON.stringify(result.matches.map(m=>m.value)) === JSON.stringify(challenge.expectedMatches);
  },[result,challenge,isSql]);
  if (!challenge) return <div className="empty-state">Challenge not found. <Link to="/challenges">Back to challenges</Link></div>;
  async function run() {
    setBusy(true); setMessage(""); setResult(null); setSubmitted(false);
    try {
      const output = isSql ? await executeSql(challenge.setupScript,code) : await executeRegex(code,flags,sample);
      setResult(output);
      if (!output.success) setMessage(output.error || "Execution failed.");
      else setMessage(isSql ? "Query executed successfully." : `${output.matches.length} match(es) found.`);
    } catch(error) { setMessage(error.message); }
    finally { setBusy(false); }
  }
  function submit() {
    if (!result) return setMessage("Run your solution before submitting.");
    setSubmitted(true);
    if (passed) {
      const old=JSON.parse(localStorage.getItem("querylab-completed")||"[]");
      localStorage.setItem("querylab-completed",JSON.stringify([...new Set([...old,challenge.id])]));
    }
    setMessage(passed ? "Excellent work! Your output matches the sample answer." : "Not quite there yet. Compare your output with the challenge criteria and try again.");
  }
  return <div className="workbench-page">
    <div className="workbench-heading"><div><Link to="/challenges" className="back-link"><ArrowLeft size={15}/> All challenges</Link><div className="wb-title-row"><h1>{challenge.title}</h1><span className={`difficulty ${challenge.difficulty.toLowerCase()}`}>{challenge.difficulty.toLowerCase()}</span></div><p>{challenge.track} · {challenge.time}</p></div><div className="wb-actions"><button className="button button-ghost" onClick={()=>{setCode(challenge.starterCode);setResult(null);setMessage("");}}><RotateCcw size={15}/> Reset</button><button className="button button-primary" disabled={busy} onClick={run}><Play size={15}/>{busy?"Running...":"Run code"}</button><button className="button button-success" onClick={submit}><Send size={15}/> Submit</button></div></div>
    <div className="workbench-grid"><section className="instruction-panel"><div className="panel-label">CHALLENGE BRIEF</div><h2>Problem</h2><p>{challenge.prompt}</p><div className="criteria-box"><strong>What to achieve</strong><p>{isSql?"Return the requested columns and rows. Column names and row values are checked against the sample result.":"Match the requested text. Review match count, positions, and capture groups in the output."}</p></div>{isSql?<><div className="panel-label schema-label">DATABASE SCHEMA</div><div className="schema-table"><div><strong>employees</strong><span>TABLE</span></div>{["id · INTEGER","name · TEXT","department · TEXT","salary · INTEGER"].map(x=><small key={x}>{x}</small>)}</div></>:<><div className="panel-label schema-label">TEST INPUT</div><textarea className="sample-input" value={sample} onChange={e=>setSample(e.target.value)}/><label className="flags-label">Regex flags <input value={flags} onChange={e=>setFlags(e.target.value)} /></label></>}</section>
    <section className="editor-panel"><div className="editor-toolbar"><div><span className="file-dot"/>{isSql?"solution.sql":"pattern.regex"}</div><span>{isSql?"SQL":"REGEX"} EDITOR</span></div><Editor height="340px" language={language} theme="vs-dark" value={code} onChange={v=>setCode(v||"")} options={{fontSize:14,minimap:{enabled:false},padding:{top:18},scrollBeyondLastLine:false,wordWrap:"on",automaticLayout:true}}/><div className="editor-hint">TIP · {isSql?"Use SELECT, WHERE, GROUP BY and ORDER BY to shape your result.":"Use parentheses to capture groups. The g flag finds all matches."}</div><div className="output-header"><div className="output-tabs"><button className={tab==="output"?"active":""} onClick={()=>setTab("output")}>Output</button><button className={tab==="details"?"active":""} onClick={()=>setTab("details")}>Execution details</button></div><span>{result?.executionTimeMs!=null?`${result.executionTimeMs.toFixed(2)} ms`:"Ready"}</span></div><div className="output-body">{!result?<div className="empty-output">Run your code to see results here.</div>:!result.success?<div className="error-output"><AlertCircle size={17}/>{result.error}</div>:isSql?<ResultTable result={result.results}/>:<><div className="match-summary">{result.matches.length} match(es) found</div><div className="highlighted-text">{highlightText(sample,result.matches)}</div>{result.matches.map((m,i)=><div className="match-row" key={i}><b>Match {i+1}</b><code>{m.value}</code><span>index {m.index}</span>{m.groups.map((g,j)=><small key={j}>${j+1}: {g??"undefined"}</small>)}</div>)}</>}{tab==="details"&&result&&<pre className="details-pre">{JSON.stringify(result,null,2)}</pre>}</div>{submitted&&<div className={`submission-banner ${passed?"pass":"fail"}`}>{passed?<CheckCircle2 size={17}/>:<AlertCircle size={17}/>} {passed?"Challenge passed":"Challenge not passed"}</div>}{message&&<div className="feedback-line">{message}</div>}</section></div>
  </div>;
}
