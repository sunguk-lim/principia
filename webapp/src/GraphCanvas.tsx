import cytoscape, { type CollectionReturnValue, type Core, type NodeSingular } from "cytoscape";
import { useEffect, useRef } from "react";
import type { GraphData, SemanticRelation, StatusMap } from "./types";
import { overviewPositions } from "./layout";

type GraphEdgeType = SemanticRelation["type"];
type GraphEdge = {s:string; t:string; type?:GraphEdgeType; reason?:string};
type LearningRoadmap = {target:string; requiredIds:string[]; requiredEdges:{source:string;target:string}[]};

const rootColor = (root: string) => ({ ml:"#8b9cff", math:"#f4c95d", os:"#55d6be", gpu:"#ff8a65", databases:"#d48cff", algorithms:"#65a8ff", networking:"#ff6b91", observability:"#7ee787", languages:"#c9a0ff", "parallel-computing":"#55c2ff" } as Record<string,string>)[root] || "#8b9cff";
const FOCUS_CLASSES = "focus-muted focus-context focus-selected prerequisite-node dependent-node context-node focus-edge prerequisite-edge dependent-edge context-edge";

interface Props {
  data: GraphData;
  statuses: StatusMap;
  selectedId: string | null;
  visibleIds: Set<string>;
  roadmap: LearningRoadmap | null;
  onSelect: (id: string) => void;
  onClear: () => void;
}

function typeOf(edge: cytoscape.EdgeSingular): GraphEdgeType {
  return (edge.data("type") || "REQUIRES") as GraphEdgeType;
}

function directRelations(node: NodeSingular) {
  const prerequisites = node.outgoers("edge").filter(edge => typeOf(edge as cytoscape.EdgeSingular) === "REQUIRES");
  const dependents = node.incomers("edge").filter(edge => typeOf(edge as cytoscape.EdgeSingular) === "REQUIRES");
  const contextual = node.connectedEdges().filter(edge => typeOf(edge as cytoscape.EdgeSingular) !== "REQUIRES");
  return {
    prerequisiteEdges: prerequisites,
    prerequisiteNodes: prerequisites.targets(),
    dependentEdges: dependents,
    dependentNodes: dependents.sources(),
    contextEdges: contextual,
    contextNodes: contextual.connectedNodes().not(node),
  };
}

function contextualEdges(nodes: GraphData["nodes"], existing: GraphEdge[]) {
  const seen = new Set(existing.map(edge => `${edge.s}:${edge.t}:REQUIRES`));
  const result: GraphEdge[] = [];
  for (const node of nodes) for (const relation of node.relations || []) {
    const key = `${node.id}:${relation.t}:${relation.type}`;
    if (!seen.has(key)) { seen.add(key); result.push({ s: node.id, t: relation.t, type: relation.type, reason: relation.reason }); }
  }
  return result;
}

function roadmapCollection(cy: Core, roadmap: LearningRoadmap): CollectionReturnValue {
  const ids = new Set([...roadmap.requiredIds, roadmap.target]);
  const selected = cy.getElementById(roadmap.target) as NodeSingular;
  const nodes = cy.nodes().filter(node => ids.has(node.id()));
  const expectedEdges = new Set(roadmap.requiredEdges.map(edge => `${edge.source}:${edge.target}`));
  const edges = cy.edges().filter(edge => typeOf(edge) === "REQUIRES" && expectedEdges.has(`${edge.source().id()}:${edge.target().id()}`));
  cy.elements().removeClass(FOCUS_CLASSES);
  cy.elements().not(nodes.union(edges)).addClass("focus-muted");
  nodes.not(selected).addClass("focus-context");
  selected.addClass("focus-selected");
  edges.addClass("focus-edge");
  nodes.not(selected).addClass("prerequisite-node");
  edges.addClass("prerequisite-edge");
  return nodes.union(edges);
}

export function GraphCanvas({ data, statuses, selectedId, visibleIds, roadmap, onSelect, onClear }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const graph = useRef<Core | null>(null);
  const selectRef = useRef(onSelect);
  const clearRef = useRef(onClear);
  selectRef.current = onSelect;
  clearRef.current = onClear;

  useEffect(() => {
    if (!host.current) return;
    const nodes = data.nodes.filter(node => node.isCanonical !== false);
    const ids = new Set(nodes.map(node => node.id));
    const reasons = new Map(nodes.map(n => [n.id, n.prerequisiteReasons]));
    const requiredEdges = data.edges.filter(edge => ids.has(edge.s) && ids.has(edge.t))
      .map(edge => ({ ...edge, type: "REQUIRES" as const, reason: reasons.get(edge.s)?.[edge.t] }));
    const optionalEdges = contextualEdges(nodes, requiredEdges).filter(edge => ids.has(edge.s) && ids.has(edge.t));
    const positions = overviewPositions([...ids], [...requiredEdges, ...optionalEdges]);
    const cy = cytoscape({
      container: host.current,
      elements: [
        ...nodes.map(node => ({ data: { id: node.id, statusId: node.statusId || node.id, label: node.title, root: node.root, rootColor: rootColor(node.root), type: node.type, level: node.level }, position: positions.get(node.id) })),
        ...[...requiredEdges, ...optionalEdges].map((edge, index) => ({ data: { id: `e${index}`, source: edge.s, target: edge.t, type: edge.type, reason: edge.reason || "" } })),
      ],
      minZoom: .08, maxZoom: 3.2, wheelSensitivity: .18,
      style: [
        { selector: "node", style: { "background-color": "data(rootColor)", "border-width": 1.5, "border-color": "#667085", label: "data(label)", color: "#dce7f7", "font-size": 14, "min-zoomed-font-size": 0, "text-opacity": .68, "text-outline-width": 2, "text-outline-color": "#0b1020", "text-valign": "bottom", "text-margin-y": 6, width: 16, height: 16 } },
        { selector: 'node[type="axiom"]', style: { shape: "diamond", width: 12, height: 12 } },
        { selector: "node[?studied]", style: { "border-color": "#38d39f", "border-width": 3 } },
        { selector: "edge", style: { width: 1.6, "line-color": "#344054", "target-arrow-shape": "none", "curve-style": "bezier", opacity: .16 } },
        { selector: 'edge[type="REQUIRES"]', style: { "line-color": "#829bbd", "target-arrow-color": "#829bbd", "target-arrow-shape": "triangle", opacity: .46 } },
        { selector: 'edge[type="ALTERNATIVE_TO"]', style: { "line-color": "#a58bff", "line-style": "dashed", opacity: .52 } },
        { selector: 'edge[type="CONTRASTS_WITH"]', style: { "line-color": "#ff8a65", "line-style": "dotted", opacity: .52 } },
        { selector: 'edge[type="APPLIES_TO"]', style: { "line-color": "#52dbbc", "target-arrow-color": "#52dbbc", "target-arrow-shape": "triangle", "line-style": "dashed", opacity: .52 } },
        { selector: 'edge[type="USES"]', style: { "line-color": "#ef93cc", "target-arrow-color": "#ef93cc", "target-arrow-shape": "triangle", opacity: .52 } },
        { selector: ".filtered", style: { opacity: .025, "text-opacity": 0 } },
        { selector: ".focus-muted", style: { opacity: .035, "text-opacity": 0 } },
        { selector: "node.focus-context", style: { opacity: .78, "text-opacity": .9 } },
        { selector: "node.prerequisite-node", style: { opacity: 1, "border-width": 4, "border-color": "#f5b942", "text-opacity": 1, "z-index": 12 } },
        { selector: "node.dependent-node", style: { opacity: 1, "border-width": 4, "border-color": "#55c2ff", "text-opacity": 1, "z-index": 12 } },
        { selector: "node.context-node", style: { opacity: .94, "border-width": 3, "border-color": "#a58bff", "text-opacity": 1, "z-index": 11 } },
        { selector: "node.focus-selected", style: { opacity: 1, "border-width": 5, "border-color": "#ffffff", width: 25, height: 25, "font-size": 11, "text-opacity": 1, "z-index": 20 } },
        { selector: "edge.focus-edge", style: { opacity: .58, width: 1.4, "line-color": "#667085", "target-arrow-color": "#667085", "target-arrow-shape": "triangle", "arrow-scale": .7, "z-index": 8 } },
        { selector: "edge.prerequisite-edge", style: { opacity: 1, width: 3, "line-color": "#f5b942", "target-arrow-color": "#f5b942", "arrow-scale": .95, "z-index": 15 } },
        { selector: "edge.dependent-edge", style: { opacity: 1, width: 3, "line-color": "#55c2ff", "target-arrow-color": "#55c2ff", "arrow-scale": .95, "z-index": 15 } },
        { selector: "edge.context-edge", style: { opacity: 1, width: 2.5, "z-index": 12 } },
        { selector: "node.labels-hidden", style: { "text-opacity": 0 } },
        { selector: "node.inspected, node.focus-selected", style: { "text-opacity": 1, "font-weight": "bold" } },
      ],
      layout: { name: "preset", fit: true, padding: 32 },
    });
    const ranked = cy.nodes().toArray().sort((a,b) => b.degree() - a.degree());
    const setLabelDensity = () => {
      const zoom = cy.zoom(), size = Math.max(13, 12 / zoom);
      const boxes: number[][] = [];
      cy.batch(() => {
        const priority = (n: NodeSingular) => n.hasClass("focus-selected") ? 3 : n.hasClass("focus-muted") || n.hasClass("filtered") ? 0 : 1;
        for (const n of [...ranked].sort((a,b) => priority(b)-priority(a))) {
          const {x,y} = n.position(), w = String(n.data("label")).length * size * .31;
          const hide = boxes.some(([cx,cy,cw]) => Math.abs(cx-x) < cw+w+size && Math.abs(cy-y) < size*1.6);
          n.toggleClass("labels-hidden", hide);
          if (!hide) boxes.push([x,y,w]);
        }
        cy.nodes().style("font-size", size);
      });
    };
    setLabelDensity(); cy.on("zoom", setLabelDensity);
    cy.on("tap", "node", event => selectRef.current(event.target.id()));
    cy.on("tap", event => { if (event.target === cy) clearRef.current(); });
    cy.nodes().forEach(n => { n.scratch("home", {...n.position()}); });
    cy.on("mouseover", "node", e => e.target.addClass("inspected"));
    cy.on("mouseout", "node", e => e.target.removeClass("inspected"));
    graph.current = cy;
    return () => {
      cy.destroy(); graph.current = null;
    };
  }, [data]);

  useEffect(() => {
    const cy = graph.current; if (!cy) return;
    cy.nodes().forEach(node => {
      node.toggleClass("filtered", !visibleIds.has(node.id()));
      node.data("studied", statuses[String(node.data("statusId"))]?.status === "done");
    });
    cy.edges().forEach(edge => { edge.toggleClass("filtered", !visibleIds.has(edge.source().id()) || !visibleIds.has(edge.target().id())); });
  }, [visibleIds, statuses]);

  useEffect(() => {
    const cy = graph.current; if (!cy) return;
    const frame = requestAnimationFrame(() => {
      cy.resize();
      cy.elements().removeClass(FOCUS_CLASSES);
      cy.nodes().positions(n => ({...n.scratch("home")}));
      if (!selectedId) { cy.fit(cy.elements(), 60); cy.emit("zoom"); return; }
      const node = cy.getElementById(selectedId) as NodeSingular;
      if (!node.length) return;
      let focused: CollectionReturnValue;
      if (roadmap) {
        focused = roadmapCollection(cy, roadmap);
        focused.layout({ name: "breadthfirst", roots: [selectedId], directed: true, fit: false, spacingFactor: 1.35, animate: false }).run();
      } else {
        const r = directRelations(node);
        focused = node.closedNeighborhood();
        cy.elements().not(focused).addClass("focus-muted");
        node.addClass("focus-selected");
        r.contextNodes.addClass("context-node");
        r.contextEdges.addClass("context-edge");
        r.prerequisiteNodes.addClass("prerequisite-node");
        r.prerequisiteEdges.addClass("focus-edge prerequisite-edge");
        r.dependentNodes.addClass("dependent-node");
        r.dependentEdges.addClass("focus-edge dependent-edge");
      }
      cy.fit(focused, 40);
      cy.emit("zoom");
    });
    return () => cancelAnimationFrame(frame);
  }, [data, selectedId, roadmap]);

  return <div className="graph-canvas" ref={host} aria-label="Interactive Principia knowledge graph" />;
}
