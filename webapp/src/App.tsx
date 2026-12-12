import { useEffect, useMemo, useState } from "react";
import { GraphCanvas } from "./GraphCanvas";
import { NodePanel } from "./NodePanel";
import { loadStatuses, saveStatus } from "./status-store";
import { emptyStatus, statusLabel, type GraphData, type GraphNode, type StatusMap, type StoreMode, type StudyStatus } from "./types";
import { canonicalNodeId, learningRoadmap } from "./graph-utils";
import { loadGraph } from "./graph-data";

const ROOT_COLORS: Record<string,string> = { ml:"#8b9cff", math:"#f4c95d", os:"#55d6be", gpu:"#ff8a65", databases:"#d48cff", algorithms:"#65a8ff", networking:"#ff6b91", observability:"#7ee787", languages:"#c9a0ff", "parallel-computing":"#55c2ff" };

export default function App() {
  const [data, setData] = useState<GraphData | null>(null);
  const [statuses, setStatuses] = useState<StatusMap>({});
  const [mode, setMode] = useState<StoreMode>("device");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [root, setRoot] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [roadmapTargetId, setRoadmapTargetId] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      loadGraph(),
      loadStatuses(),
    ]).then(([graph, study]) => { setData(graph); setStatuses(study.statuses); setMode(study.mode); }).catch(error => console.error(error));
  }, []);

  const allById = useMemo(() => new Map((data?.nodes || []).map(node => [node.id, node])), [data]);
  const canonicalNodes = useMemo(() => (data?.nodes || []).filter(node => node.isCanonical !== false), [data]);
  const byId = useMemo(() => new Map(canonicalNodes.map(node => [node.id, node])), [canonicalNodes]);
  const statusFor = (node: GraphNode) => statuses[node.statusId || node.id] || emptyStatus();
  const roots = useMemo(() => [...new Set(canonicalNodes.map(node => node.root))].sort(), [canonicalNodes]);
  const visibleNodes = useMemo(() => {
    if (!data) return [];
    const needle = query.trim().toLowerCase();
    return canonicalNodes.filter(node => {
      const study = statusFor(node).status;
      return (root === "all" || node.root === root) && (statusFilter === "all" || study === statusFilter) && (!needle || `${node.title} ${node.id} ${(node.aliases || []).join(" ")} ${node.summary} ${node.tags.join(" ")}`.toLowerCase().includes(needle));
    });
  }, [canonicalNodes, query, root, statusFilter, statuses]);
  const visibleIds = useMemo(() => new Set(visibleNodes.map(node => node.id)), [visibleNodes]);
  const selected = selectedId ? byId.get(selectedId) || null : null;
  const done = canonicalNodes.filter(node => statusFor(node).status === "done").length;
  const active = canonicalNodes.filter(node => statusFor(node).status === "in_progress").length;

  const selectNode = (id: string) => { setRoadmapTargetId(null); setSelectedId(canonicalNodeId(id, allById)); setMenuOpen(false); };

  useEffect(() => {
    const readHash = () => {
      const match = window.location.hash.match(/^#node=(.+)$/);
      if (match && allById.has(match[1])) selectNode(match[1]);
    };
    readHash(); window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, [allById]);
  const save = async (id: string, value: StudyStatus) => {
    const saved = await saveStatus(id, value, statuses);
    setStatuses(current => ({ ...current, [id]: saved }));
  };

  const activeRoadmap = useMemo(() => {
    if (!roadmapTargetId || !data) return null;
    const ids = new Set(learningRoadmap(roadmapTargetId, byId, statuses).map(n => n.id));
    ids.add(roadmapTargetId);
    return { target: roadmapTargetId, requiredIds: [...ids].filter(id => id !== roadmapTargetId),
      requiredEdges: data.edges.filter(e => ids.has(e.s) && ids.has(e.t)).map(e => ({source:e.s,target:e.t})) };
  }, [roadmapTargetId, data, byId, statuses]);
  if (!data) return <div className="loading"><div className="orb" /><strong>Assembling the knowledge graph…</strong></div>;
  return <div className="shell">
    <header className="topbar"><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>Explore</button><div className="wordmark"><span className="mark">P</span><div><strong>Principia</strong><small>Neo4j learning graph</small></div></div><div className="top-stats"><span><b>{canonicalNodes.length}</b> entities</span><span><b>{data.edges.length}</b> requirements</span><span className="progress"><i style={{ width: `${Math.round(done / canonicalNodes.length * 100)}%` }} /><b>{done}</b> studied</span></div></header>
    <aside className={`explorer ${menuOpen ? "open" : ""}`}><div className="explorer-head"><span className="eyebrow">Explore</span><button className="close-mobile" onClick={() => setMenuOpen(false)}>×</button><h1>Explore the ontology</h1><p>Follow prerequisites from foundations to the concepts that depend on them.</p></div>
      <input className="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search concepts, fields, ideas…" />
      <div className="filter-row"><select value={root} onChange={e => setRoot(e.target.value)}><option value="all">All fields</option>{roots.map(value => <option key={value}>{value}</option>)}</select><select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option value="all">All progress</option><option value="not_started">Not started</option><option value="in_progress">In progress</option><option value="blocked">Blocked</option><option value="done">Done</option><option value="custom">Custom</option></select></div>
      <div className="study-summary"><span><b>{active}</b> in progress</span><span><b>{done}</b> done</span><span><b>{visibleNodes.length}</b> visible</span></div>
      <div className="node-list">{visibleNodes.map(node => <button key={node.id} className={`node-row ${node.id === selectedId ? "active" : ""}`} onClick={() => selectNode(node.id)}><i style={{ background: ROOT_COLORS[node.root] || "#8b9cff" }} /><span><strong>{node.title}</strong><small>{node.root} · L{node.level}</small></span><em className={statusFor(node).status}>{statusLabel(statusFor(node))}</em></button>)}</div>
    </aside>
    <main className={`graph-stage ${selected ? "panel-open" : ""}`}><GraphCanvas data={data} statuses={statuses} selectedId={selectedId} visibleIds={visibleIds} roadmap={activeRoadmap} onSelect={selectNode} onClear={() => { setSelectedId(null); setRoadmapTargetId(null); }} />
      {selected && <div className="relationship-toolbar">
        <div><span className="eyebrow">{activeRoadmap ? "Learning roadmap" : "Direct connections"}</span><strong>{selected.title}</strong></div>
        <div className="depth-toggle">
          <button onClick={() => setRoadmapTargetId(roadmapTargetId ? null : selected.id)}>{roadmapTargetId ? "Connections" : "Roadmap"}</button>
          <button onClick={() => { setSelectedId(null); setRoadmapTargetId(null); }}>Overview</button>
        </div>
      </div>}
      <div className="graph-hud" style={{flexWrap:"wrap",gap:8,fontSize:12,background:"#080b12eb",padding:8,borderRadius:8}}>
        {activeRoadmap ? <b>Goal → required foundations</b> : <>
          <b style={{color:selected ? "#f5b942" : "#c0d2eb"}}>→ Requires</b>
          {selected && <b style={{color:"#55c2ff"}}>← Required by</b>}
          <b style={{color:"#ef93cc"}}>→ Uses</b><b style={{color:"#52dbbc"}}>⇢ Applies to</b>
          <b style={{color:"#a58bff"}}>– – Alternative</b><b style={{color:"#ff8a65"}}>··· Contrast</b>
        </>}
      </div>
    </main>
    {selected && <NodePanel key={selected.id + (statuses[selected.statusId || selected.id]?.updated_at || "")} node={selected} byId={byId} statuses={statuses} mode={mode} onClose={() => {setSelectedId(null); setRoadmapTargetId(null);}} onSelect={selectNode} onSave={save} />}
    {menuOpen && <button className="scrim" aria-label="Close explorer" onClick={() => setMenuOpen(false)} />}
  </div>;
}
