import markdown from '../docs/blueprints/CLUSTER_1_1_JAVA_EXECUTION_BLUEPRINT_V1.md?raw';
import type { Entry } from './roadmap';
export const blueprintText = markdown;
export const blueprintLines = markdown.split(/\r?\n/);
export type BlueprintChapter = Entry & { parts: Entry[] };
export function blueprintAnchor(line: string): string | undefined {
  if (/^# Cluster 1\.1 — /.test(line)) return 'blueprint-1.1';
  const c=/^## Chapter (C\d+) — /.exec(line); if(c) return 'blueprint-chapter-'+c[1];
  const p=/^### Part (1\.1\.\d+) — /.exec(line); if(p) return 'blueprint-part-'+p[1];
  const s=/^## (\d+)\. /.exec(line); if(s) return 'blueprint-section-'+s[1];
  return undefined;
}
export function parseBlueprint(source:string) {
  const chapters:BlueprintChapter[]=[], parts:Entry[]=[], sections:Entry[]=[];
  let chapter:BlueprintChapter|undefined;
  for(const line of source.split(/\r?\n/)){
    const c=/^## Chapter (C\d+) — (.+)$/.exec(line);
    if(c){chapter={id:c[1]!,title:c[2]!,href:'#blueprint-chapter-'+c[1],parts:[]};chapters.push(chapter);continue;}
    const p=/^### Part (1\.1\.\d+) — (.+)$/.exec(line);
    if(p&&chapter){const part={id:p[1]!,title:p[2]!,href:'#blueprint-part-'+p[1]};chapter.parts.push(part);parts.push(part);continue;}
    const s=/^## (\d+)\. (.+)$/.exec(line);
    if(s){chapter=undefined;sections.push({id:s[1]!,title:s[2]!,href:'#blueprint-section-'+s[1]});}
  }
  return {chapters,parts,sections};
}
export const blueprint=parseBlueprint(blueprintText);
const searchable=[
  {id:'1.1',title:'Java program execution, object semantics and correctness',href:'#blueprint-1.1',kind:'Blueprint'},
  ...blueprint.chapters.map(c=>({...c,kind:'Blueprint chapter'})),
  ...blueprint.parts.map(p=>({...p,kind:'Planned part'})),
  ...blueprint.sections.map(s=>({...s,kind:'Blueprint section'}))
];
export function searchBlueprint(query:string){
  const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return terms.length?searchable.filter(e=>terms.every(t=>(e.id+' '+e.title+' '+e.kind).toLowerCase().includes(t))):[];
}
