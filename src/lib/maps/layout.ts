// Build-time layout for lesson maps (flowcharts). ELK runs in Node during the
// Astro build, so the page ships only coordinates and a small Preact viewer.
import ELK from 'elkjs/lib/elk.bundled.js';
import type { LessonMap } from '../pack/schema.ts';

export type Pt = [number, number];
export interface PlacedNode {
  id: string;
  lines: string[];
  kind: LessonMap['nodes'][number]['kind'];
  section?: string;
  x: number; y: number; w: number; h: number;
}
export interface PlacedGroup { id: string; label: string; x: number; y: number; w: number; h: number }
export interface PlacedEdge {
  from: string; to: string;
  style: 'solid' | 'dashed';
  points: Pt[];
  label?: { lines: string[]; x: number; y: number; w: number; h: number };
}
export interface PlacedMap {
  id: string; title: string; summary?: string;
  width: number; height: number;
  groups: PlacedGroup[]; nodes: PlacedNode[]; edges: PlacedEdge[];
}

// Text metrics are estimates (no DOM at build time); the viewer uses the same
// font sizes, so boxes fit with a little slack.
const NODE_FONT_W = 7.3; // px per char at 13px
const NODE_LINE_H = 17;
const NODE_PAD_X = 12;
const NODE_PAD_Y = 9;
const NODE_MAX_CHARS = 24;
const EDGE_FONT_W = 6.2; // px per char at 11px
const EDGE_LINE_H = 14;
const EDGE_MAX_CHARS = 22;
const GROUP_HEAD = 26;

export function wrap(text: string, max: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= max) cur += ' ' + w;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [''];
}

const widest = (lines: string[]) => Math.max(...lines.map((l) => l.length));

type ElkNode = { id: string; x?: number; y?: number; width?: number; height?: number; children?: ElkNode[]; layoutOptions?: Record<string, string>; labels?: unknown[] };
type ElkEdge = {
  id: string; sources: string[]; targets: string[];
  labels?: { id?: string; text: string; width: number; height: number; x?: number; y?: number }[];
  sections?: { startPoint: { x: number; y: number }; endPoint: { x: number; y: number }; bendPoints?: { x: number; y: number }[] }[];
  container?: string;
};

const elk = new ELK();

export async function layoutMap(map: LessonMap): Promise<PlacedMap> {
  const nodeLines = new Map(map.nodes.map((n) => [n.id, wrap(n.label, NODE_MAX_CHARS)]));
  const size = (id: string) => {
    const lines = nodeLines.get(id)!;
    return { width: Math.max(64, Math.ceil(widest(lines) * NODE_FONT_W + NODE_PAD_X * 2)), height: lines.length * NODE_LINE_H + NODE_PAD_Y * 2 };
  };
  const leaf = (id: string): ElkNode => ({ id, ...size(id) });

  // Keep the author's order (it drives cycle breaking): a group sits where its
  // first node appears.
  const groupChildren = new Map<string, ElkNode[]>(map.groups.map((g) => [g.id, []]));
  const top: ElkNode[] = [];
  for (const n of map.nodes) {
    if (!n.group) { top.push(leaf(n.id)); continue; }
    const kids = groupChildren.get(n.group)!;
    if (!kids.length) {
      top.push({
        id: `group:${n.group}`,
        children: kids,
        layoutOptions: { 'elk.padding': `[top=${GROUP_HEAD + 8},left=12,bottom=12,right=12]` },
      });
    }
    kids.push(leaf(n.id));
  }

  const edgeLabels = map.edges.map((e) => (e.label ? wrap(e.label, EDGE_MAX_CHARS) : null));
  const edges: ElkEdge[] = map.edges.map((e, i) => ({
    id: `e${i}`,
    sources: [e.from],
    targets: [e.to],
    labels: edgeLabels[i]
      ? [{ id: `l${i}`, text: e.label!, width: Math.ceil(widest(edgeLabels[i]!) * EDGE_FONT_W + 8), height: edgeLabels[i]!.length * EDGE_LINE_H + 4 }]
      : [],
  }));

  const root = (await elk.layout({
    id: 'root',
    layoutOptions: {
      'elk.algorithm': 'layered',
      'elk.direction': map.direction === 'right' ? 'RIGHT' : 'DOWN',
      'elk.hierarchyHandling': 'INCLUDE_CHILDREN',
      'elk.edgeRouting': 'ORTHOGONAL',
      'elk.layered.spacing.nodeNodeBetweenLayers': '46',
      'elk.spacing.nodeNode': '26',
      'elk.layered.spacing.edgeNodeBetweenLayers': '18',
      'elk.spacing.edgeLabel': '4',
      'elk.edgeLabels.inline': 'false',
      'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX',
      'elk.layered.considerModelOrder.strategy': 'NODES_AND_EDGES',
      'elk.layered.cycleBreaking.strategy': 'MODEL_ORDER',
      'elk.padding': '[top=16,left=16,bottom=16,right=16]',
    },
    children: top,
    edges,
  } as never)) as unknown as ElkNode & { edges: ElkEdge[] };

  // Absolute positions: ELK gives children relative to their parent.
  const abs = new Map<string, { x: number; y: number; w: number; h: number }>();
  abs.set('root', { x: 0, y: 0, w: root.width ?? 0, h: root.height ?? 0 });
  const walk = (n: ElkNode, ox: number, oy: number) => {
    for (const c of n.children ?? []) {
      const x = ox + (c.x ?? 0);
      const y = oy + (c.y ?? 0);
      abs.set(c.id, { x, y, w: c.width ?? 0, h: c.height ?? 0 });
      walk(c, x, y);
    }
  };
  walk(root, 0, 0);

  const nodes: PlacedNode[] = map.nodes.map((n) => {
    const p = abs.get(n.id)!;
    return { id: n.id, lines: nodeLines.get(n.id)!, kind: n.kind, section: n.section, x: p.x, y: p.y, w: p.w, h: p.h };
  });
  const groups: PlacedGroup[] = map.groups
    .filter((g) => abs.has(`group:${g.id}`))
    .map((g) => ({ id: g.id, label: g.label, ...pick(abs.get(`group:${g.id}`)!) }));

  // Edges may be reported inside a group; offset by their container.
  const allEdges: ElkEdge[] = [];
  const collect = (n: ElkNode & { edges?: ElkEdge[] }) => {
    for (const e of n.edges ?? []) allEdges.push({ ...e, container: e.container ?? n.id });
    for (const c of n.children ?? []) collect(c as ElkNode & { edges?: ElkEdge[] });
  };
  collect(root);
  const byId = new Map(allEdges.map((e) => [e.id, e]));

  const placedEdges: PlacedEdge[] = map.edges.map((e, i) => {
    const le = byId.get(`e${i}`)!;
    const off = abs.get(le.container ?? 'root') ?? { x: 0, y: 0 };
    const s = le.sections?.[0];
    const points: Pt[] = s
      ? [s.startPoint, ...(s.bendPoints ?? []), s.endPoint].map((p) => [round(p.x + off.x), round(p.y + off.y)] as Pt)
      : [];
    const lab = le.labels?.[0];
    return {
      from: e.from, to: e.to, style: e.style, points,
      label: edgeLabels[i] && lab
        ? { lines: edgeLabels[i]!, x: round((lab.x ?? 0) + off.x), y: round((lab.y ?? 0) + off.y), w: lab.width, h: lab.height }
        : undefined,
    };
  });

  return {
    id: map.id, title: map.title, summary: map.summary,
    width: Math.ceil(root.width ?? 0), height: Math.ceil(root.height ?? 0),
    groups, nodes: nodes.map((n) => ({ ...n, x: round(n.x), y: round(n.y) })), edges: placedEdges,
  };
}

const round = (v: number) => Math.round(v * 10) / 10;
const pick = (p: { x: number; y: number; w: number; h: number }) => ({ x: round(p.x), y: round(p.y), w: p.w, h: p.h });
