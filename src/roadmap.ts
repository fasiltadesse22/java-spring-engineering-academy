import markdown from '../docs/roadmap/MASTER_ROADMAP_V5.md?raw';

export const roadmapText = markdown;
export type Entry = { id: string; title: string; href: string };
export type Cluster = Entry & { anchors: Entry[]; effort?: [number, number] };
export type Phase = Entry & { clusters: Cluster[] };
export type RoadmapIndex = { sections: Entry[]; phases: Phase[]; clusters: Cluster[]; anchors: Entry[]; hours: [number, number] };

export function anchorForLine(line: string): string | undefined {
  const section = /^## (\d+)\.\s/.exec(line);
  if (section) return 'section-' + section[1];
  const phase = /^### Phase (\d+) — /.exec(line);
  if (phase) return 'phase-' + phase[1];
  const cluster = /^#### Cluster (\d+\.\d+) — /.exec(line);
  if (cluster) return 'cluster-' + cluster[1];
  const part = /^- (\d+\.\d+\.\d+)\s/.exec(line);
  if (part) return 'scope-' + part[1];
  return undefined;
}

export function parseRoadmap(source: string): RoadmapIndex {
  const sections: Entry[] = [], phases: Phase[] = [], clusters: Cluster[] = [], anchors: Entry[] = [];
  let phase: Phase | undefined, cluster: Cluster | undefined;
  let inCurriculum = false;
  for (const line of source.split(/\r?\n/)) {
    const s = /^## (\d+)\.\s+(.+)$/.exec(line);
    if (s) {
      sections.push({id: s[1]!, title: s[2]!, href: '#section-' + s[1]});
      inCurriculum = s[1] === '6'; phase = undefined; cluster = undefined; continue;
    }
    if (!inCurriculum) continue;
    const p = /^### Phase (\d+) — (.+)$/.exec(line);
    if (p) {
      phase = { id: p[1]!, title: p[2]!, href: '#phase-' + p[1], clusters: [] };
      phases.push(phase); cluster = undefined; continue;
    }
    const c = /^#### Cluster (\d+\.\d+) — (.+)$/.exec(line);
    if (c && phase) {
      cluster = { id: c[1]!, title: c[2]!, href: '#cluster-' + c[1], anchors: [] };
      phase.clusters.push(cluster); clusters.push(cluster); continue;
    }
    const a = /^- (\d+\.\d+\.\d+)\s+(.+)$/.exec(line);
    if (a && cluster && a[1]!.startsWith(cluster.id + '.')) {
      const entry = {id: a[1]!, title: a[2]!, href: '#scope-' + a[1]};
      cluster.anchors.push(entry); anchors.push(entry);
    }
    const h = /\*\*Technical effort:\*\* (\d+)–(\d+) hours/.exec(line);
    if (h && cluster) cluster.effort = [Number(h[1]), Number(h[2])];
  }
  const hours = clusters.reduce<[number,number]>((sum,c) => [sum[0]+(c.effort?.[0]??0),sum[1]+(c.effort?.[1]??0)], [0,0]);
  return {sections,phases,clusters,anchors,hours};
}

export const roadmap = parseRoadmap(roadmapText);
export const sourceLines = roadmapText.split(/\r?\n/);
export const searchable = [
  ...roadmap.sections.map(e=>({...e,kind:'Section'})),
  ...roadmap.phases.map(e=>({...e,kind:'Phase'})),
  ...roadmap.clusters.map(e=>({...e,kind:'Cluster'})),
  ...roadmap.anchors.map(e=>({...e,kind:'Scope anchor'})),
];
export function searchRoadmap(query: string) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return terms.length ? searchable.filter(e=>terms.every(term=>(e.id+' '+e.title+' '+e.kind).toLowerCase().includes(term))) : [];
}
