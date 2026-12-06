import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {lessons} from './lessonRegistry';
import { blueprint, blueprintAnchor, blueprintLines, blueprintText } from './blueprint';
function anchor(node:{position?:{start:{line:number}}}|undefined) {
  const line=node?.position?.start.line;
  return line?blueprintAnchor(blueprintLines[line-1]??''):undefined;
}
const components:Components={
  h1:({node,children,...props})=><h1 {...props} id={anchor(node)}>{children}</h1>,
  h2:({node,children,...props})=><h2 {...props} id={anchor(node)}>{children}</h2>,
  h3:({node,children,...props})=><h3 {...props} id={anchor(node)}>{children}</h3>,
  table:({node:_node,children,...props})=><div className="table-scroll" tabIndex={0} role="region" aria-label="Blueprint table"><table {...props}>{children}</table></div>,
  a:({node:_node,href,children,...props})=><a {...props} href={href==='../roadmap/MASTER_ROADMAP_V5.md'?'#cluster-1.1':href}>{children}</a>
};
export default function BlueprintReader(){
  return <>
    <section className="hero" aria-labelledby="blueprint-title">
      <div className="eyebrow">PHASE 1 / CLUSTER 1.1 · PLANNED CURRICULUM</div>
      <h1 id="blueprint-title">Cluster 1.1 deep-learning blueprint</h1>
      <p className="hero-subtitle">Java program execution, object semantics and correctness. Read the complete learning contract before beginning any lesson.</p>
      <div className="stats blueprint-stats"><div><strong>{blueprint.chapters.length}</strong><span>Chapters</span></div><div><strong>{blueprint.parts.length}</strong><span>Planned parts</span></div><div><strong>{lessons.length}</strong><span>Authored lessons · current registry</span></div></div>
      <div className="hero-meta"><span className="planned">Blueprint V1.0</span><a href="#cluster-1.1">← Roadmap cluster scope</a><a href="https://github.com/fasiltadesse22/java-spring-engineering-academy/blob/main/docs/blueprints/CLUSTER_1_1_JAVA_EXECUTION_BLUEPRINT_V1.md" target="_blank" rel="noreferrer">Canonical Markdown ↗</a></div>
    </section>
    <section className="phase-overview" aria-label="Blueprint chapter overview">
      <div className="overview-heading"><h2>Learning sequence</h2><span>Choose a chapter to jump to its complete scope.</span></div>
      <div className="phase-list">{blueprint.chapters.map(c=><a key={c.id} href={c.href}><span className="phase-number">{c.id}</span><span className="phase-title">{c.title}</span><span className="phase-count">{c.parts.length} parts</span><span aria-hidden="true">→</span></a>)}</div>
    </section>
    {lessons.map(l=><p key={l.id}><a href={l.href}>Read authored lesson {l.id} — {l.title} →</a></p>)}
    <article className="prose" aria-label="Complete Cluster 1.1 blueprint">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{blueprintText}</ReactMarkdown>
    </article>
    <footer className="reading-footer">Blueprint scope only · implementation and learner mastery are recorded separately. <a href="#blueprint-1.1">Back to blueprint ↑</a></footer>
  </>;
}
