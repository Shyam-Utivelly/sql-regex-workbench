import { useState } from "react";
import Editor from "@monaco-editor/react";
import { Play, Trash2, Download } from "lucide-react";
import { executeSql } from "../utils/executeSql";
import { executeRegex } from "../utils/executeRegex";
import ResultTable from "../components/ResultTable";

const starterSql = "CREATE TABLE products (id INTEGER, name TEXT, price REAL);\\nINSERT INTO products VALUES (1, 'Keyboard', 49.99), (2, 'Mouse', 19.99), (3, 'Monitor', 199.00);";
export default function Sandbox() {
  const [mode,setMode]=useState("SQL");
  const [setup,setSetup]=useState(starterSql);
  const [code,setCode]=useState("SELECT * FROM products;");
  const [text,setText]=useState("Try contacting hello@querylab.dev or support@example.com.");
  const [flags,setFlags]=useState("g");
  const [result,setResult]=useState(null);
  const [busy,setBusy]=useState(false);
  async function run(){
    setBusy(true);setResult(null);
    try { setResult(mode==="SQL"?await executeSql(setup,code):await executeRegex(code,flags,text)); }
    catch(e){setResult({success:false,error:e.message});}
    finally{setBusy(false);}
  }
  function download(){
    const blob=new Blob([JSON.stringify(result,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="querylab-result.json";a.click();URL.revokeObjectURL(url);
  }
  return <div className="page"><div className="page-intro"><div className="eyebrow">EXPERIMENT WITHOUT LIMITS</div><h1>Open playground</h1><p>A safe local space to test SQL statements and regular expressions against your own sample data.</p></div><div className="sandbox-card"><div className="sandbox-toolbar"><div className="mode-switch"><button className={mode==="SQL"?"selected":""} onClick={()=>{setMode("SQL");setCode("SELECT * FROM products;");setResult(null);}}>SQL</button><button className={mode==="REGEX"?"selected":""} onClick={()=>{setMode("REGEX");setCode("([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\\\.[a-zA-Z]{2,})");setResult(null);}}>Regex</button></div><button className="button button-primary" onClick={run} disabled={busy}><Play size={15}/>{busy?"Running...":"Run"}</button></div>{mode==="SQL"?<><div className="sandbox-label">1. DATABASE SETUP / SAMPLE DATA</div><Editor height="170px" language="sql" theme="vs-dark" value={setup} onChange={v=>setSetup(v||"")} options={{minimap:{enabled:false},fontSize:13,automaticLayout:true}}/><div className="sandbox-label">2. WRITE YOUR QUERY</div><Editor height="180px" language="sql" theme="vs-dark" value={code} onChange={v=>setCode(v||"")} options={{minimap:{enabled:false},fontSize:13,automaticLayout:true}}/></>:<><div className="sandbox-label">1. INPUT TEXT</div><textarea className="sandbox-text" value={text} onChange={e=>setText(e.target.value)}/><div className="sandbox-label">2. REGEX PATTERN</div><Editor height="150px" language="javascript" theme="vs-dark" value={code} onChange={v=>setCode(v||"")} options={{minimap:{enabled:false},fontSize:13,automaticLayout:true}}/><label className="flags-label">Flags <input value={flags} onChange={e=>setFlags(e.target.value)}/></label></>}<div className="sandbox-result-head"><strong>Result</strong><div><button className="icon-button" onClick={()=>setResult(null)} title="Clear result"><Trash2 size={16}/></button><button className="icon-button" onClick={download} disabled={!result} title="Download JSON"><Download size={16}/></button></div></div><div className="sandbox-result">{!result?<div className="empty-output">Your execution results will appear here.</div>:!result.success?<div className="error-output">{result.error}</div>:mode==="SQL"?<ResultTable result={result.results}/>:<pre className="details-pre">{JSON.stringify(result.matches,null,2)}</pre>}</div></div></div>;
}
