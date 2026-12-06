import { useEffect, useMemo, useState } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { anchorForLine, roadmap, roadmapText, sourceLines, searchRoadmap } from './roadmap';

import { blueprint, searchBlueprint } from './blueprint';
import BlueprintReader from './BlueprintReader';
import {lessons,getLesson,searchLessons} from './lessonRegistry';
import LessonReader from './LessonReader';

const github = 'https://github.com/fasiltadesse22/java-spring-engineering-academy';
type Theme = 'light' | 'dark';

function initialTheme(): Theme {
  try { return localStorage.getItem('academy-theme') === 'dark' ? 'dark' : 'light'; } catch { return 'light'; }
}
function lineAnchor(node: {position?: {start: {line: number}}} | undefined) {
  const line = node?.position?.start.line;
  return line ? anchorForLine(sourceLines[line-1] ?? '') : undefined;
}
const components: Components = {
  h2: ({node,children,...props}) => <h2 {...props} id={lineAnchor(node)}>{children}</h2>,
  h3: ({node,children,...props}) => <h3 {...props} id={lineAnchor(node)}>{children}</h3>,
  h4: ({node,children,...props}) => <h4 {...props} id={lineAnchor(node)}>{children}</h4>,
  li: ({node,children,...props}) => <li {...props} id={lineAnchor(node)}>{children}</li>,
  table: ({node: _node, children,...props}) => <div className="table-scroll" tabIndex={0} role="region" aria-label="Roadmap table"><table {...props}>{children}</table></div>,
};

export default function App() {
  const [theme,setTheme] = useState<Theme>(initialTheme);
  const [query,setQuery] = useState('');
  const [active,setActive] = useState(window.location.hash || '#section-1');
  const [menu,setMenu] = useState(false);
  const [expanded,setExpanded] = useState<Set<string>>(()=>new Set(['1']));
  const [openClusters,setOpenClusters] = useState<Set<string>>(()=>new Set());
  const [openChapters,setOpenChapters] = useState<Set<string>>(()=>new Set(['C01']));
  const selectedLesson=active.startsWith('#lesson-')?getLesson(active.slice('#lesson-'.length)):undefined;
  const blueprintView = active.startsWith('#blueprint-');
  const results = useMemo(()=>{const r=searchRoadmap(query),b=searchBlueprint(query); const l=searchLessons(query);return blueprintView?[...l,...b,...r]:[...l,...r,...b];},[query,blueprintView]);
  useEffect(()=>{
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('academy-theme',theme); } catch { /* storage unavailable */ }
  },[theme]);
  useEffect(()=>{
    const sync = () => {
      const hash = window.location.hash || '#section-1';
      setActive(hash);
      const match = /^#(?:phase|cluster|scope)-(\d+)(?:\.(\d+))?/.exec(hash);
      if(match?.[1]) {
        const id = match[1];
        setExpanded(old=>new Set([...old,id]));
        if(hash.startsWith('#scope-') && match[2]) setOpenClusters(old=>new Set([...old,id+'.'+match[2]]));
      }
      const chapter=blueprint.chapters.find(c=>c.href===hash||c.parts.some(p=>p.href===hash||'#lesson-'+p.id===hash));
      if(chapter) setOpenChapters(old=>new Set([...old,chapter.id]));
    };
    sync(); window.addEventListener('hashchange',sync);
    return ()=>window.removeEventListener('hashchange',sync);
  },[]);
  useEffect(()=>{if(window.location.hash===active) requestAnimationFrame(()=>document.getElementById(active.slice(1))?.scrollIntoView({block:'start'}));},[active]);
  const toggle = (id:string, setter: typeof setExpanded) => setter(old=>{const next=new Set(old); if(next.has(id))next.delete(id);else next.add(id);return next;});
  const navigate = () => {setQuery('');setMenu(false);};
  const navClass = (href:string) => active===href ? 'nav-link selected' : 'nav-link';
  return <div className="shell">
    <a className="skip-link" href="#main-content">Skip to roadmap</a>
    {menu && <button className="overlay" onClick={()=>setMenu(false)} aria-label="Close navigation"/>}
    <aside className={'sidebar'+(menu?' open':'')}>
      <a className="brand" href="#section-1" onClick={navigate}><span className="brand-mark" aria-hidden="true">J/S</span><span>JAVA &amp; SPRING<small>ENGINEERING ACADEMY</small></span></a>
      <div className="sidebar-body">
        <p className="nav-label">CURRICULUM</p>
        <nav aria-label="Roadmap navigation">
          <a className={navClass('#section-1')} href="#section-1" onClick={navigate}>Master roadmap <span className="nav-version">V5</span></a>
          <a className={navClass('#section-5')} href="#section-5" onClick={navigate}>Dependency &amp; effort overview</a>
          <a className={navClass('#blueprint-1.1')} href="#blueprint-1.1" onClick={navigate}>Cluster 1.1 blueprint <span className="nav-version">V1</span></a>
          {(blueprintView||selectedLesson)&&<div className="blueprint-tree" aria-label="Blueprint contents">{blueprint.chapters.map(chapter=><div key={chapter.id}>
            <div className="tree-row"><button className="tree-toggle" type="button" aria-label={(openChapters.has(chapter.id)?'Collapse':'Expand')+' chapter '+chapter.id} aria-expanded={openChapters.has(chapter.id)} onClick={()=>toggle(chapter.id,setOpenChapters)}>{openChapters.has(chapter.id)?'⌄':'›'}</button><a className={navClass(chapter.href)} href={chapter.href} onClick={navigate}><span className="tree-id">{chapter.id}</span>{chapter.title}</a></div>
            {openChapters.has(chapter.id)&&<div className="tree-children">{chapter.parts.map(part=>{const lesson=getLesson(part.id);return <div key={part.id}><a className={navClass(part.href)} href={part.href} onClick={navigate}><span className="tree-id">{part.id}</span>{part.title}</a>{lesson&&<a className={navClass(lesson.href)+' authored-link'} href={lesson.href} onClick={navigate}>Read lesson {lesson.id} →</a>}</div>;})}</div>}
          </div>)}<div className="blueprint-section-links">{blueprint.sections.map(s=><a className={navClass(s.href)} key={s.id} href={s.href} onClick={navigate}>{s.title}</a>)}</div></div>}
          <p className="nav-label">AUTHORED LESSONS</p>{lessons.map(l=><a className={navClass(l.href)} href={l.href} onClick={navigate} key={l.id}><span className="tree-id">{l.id}</span>{l.title}</a>)}<p className="nav-label">PHASES &amp; CLUSTERS</p>
          {roadmap.phases.map(phase=><div className="phase-nav" key={phase.id}>
            <div className="tree-row"><button className="tree-toggle" type="button" aria-label={(expanded.has(phase.id)?'Collapse':'Expand')+' phase '+phase.id} aria-expanded={expanded.has(phase.id)} onClick={()=>toggle(phase.id,setExpanded)}>{expanded.has(phase.id)?'⌄':'›'}</button><a className={navClass(phase.href)} href={phase.href} onClick={navigate}><span className="tree-id">{phase.id}</span>{phase.title}</a></div>
            {expanded.has(phase.id)&&<div className="tree-children">{phase.clusters.map(cluster=><div key={cluster.id}>
              <div className="tree-row"><button className="tree-toggle" type="button" aria-label={(openClusters.has(cluster.id)?'Collapse':'Expand')+' cluster '+cluster.id} aria-expanded={openClusters.has(cluster.id)} onClick={()=>toggle(cluster.id,setOpenClusters)}>{openClusters.has(cluster.id)?'⌄':'›'}</button><a className={navClass(cluster.href)} href={cluster.href} onClick={navigate}><span className="tree-id">{cluster.id}</span>{cluster.title}</a></div>
              {cluster.id==='1.1'&&<a className="cluster-blueprint-link" href="#blueprint-1.1" onClick={navigate}>Deep-learning blueprint →</a>}
              {openClusters.has(cluster.id)&&<div className="scope-nav">{cluster.anchors.map(a=><a key={a.id} className={navClass(a.href)} href={a.href} onClick={navigate} title={a.title}><span className="tree-id">{a.id}</span>{a.title}</a>)}</div>}
            </div>)}</div>}
          </div>)}
          <p className="nav-label">REFERENCE</p>
          {roadmap.sections.filter(s=>s.id!=='1'&&s.id!=='5'&&s.id!=='6').map(s=><a className={navClass(s.href)} key={s.id} href={s.href} onClick={navigate}>{s.title}</a>)}
        </nav>
      </div>
      <div className="sidebar-footer"><span className="status-dot"/><div><strong>Academy V0.4</strong><small>{lessons.length} authored lessons · mastery separate</small></div></div>
    </aside>
    <div className="workspace">
      <header className="topbar">
        <button className="menu-button icon-button" type="button" aria-label="Open navigation" onClick={()=>setMenu(true)}>☰</button>
        <div className="breadcrumb">ACADEMY <span>/</span> {selectedLesson?'LESSON '+selectedLesson.id:blueprintView?'CLUSTER 1.1 BLUEPRINT':'MASTER ROADMAP'}</div>
        <div className="search-area">
          <label className="search"><span aria-hidden="true">⌕</span><input aria-label="Search roadmap" type="search" placeholder="Search roadmap or blueprint…" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Escape')setQuery('');}}/></label>
          {query.trim()&&<div className="results" aria-label="Search results"><p>{results.length} result{results.length===1?'':'s'}</p>{results.slice(0,12).map(r=><a key={r.href} href={r.href} onClick={navigate}><small>{r.kind} {r.id}</small>{r.title}</a>)}{results.length===0&&<p>Try a mechanism, such as selectors or transactions.</p>}{results.length>12&&<p>Refine search to see more results.</p>}</div>}
        </div>
        <button className="icon-button theme-button" type="button" aria-label={'Switch to '+(theme==='light'?'dark':'light')+' theme'} onClick={()=>setTheme(t=>t==='light'?'dark':'light')}>{theme==='light'?'☾':'☀'}</button>
        <a className="source-link" href={github} target="_blank" rel="noreferrer">GitHub ↗</a>
      </header>
      <main id="main-content" className="reading-area">
        {selectedLesson?<LessonReader key={selectedLesson.id} lesson={selectedLesson}/>:blueprintView?<BlueprintReader/>:<>
        <section className="hero" aria-labelledby="hero-title">
          <div className="eyebrow">COURSE 1 · CURRICULUM SPECIFICATION</div>
          <h1 id="hero-title">Production Java &amp; Spring Engineering</h1>
          <p className="hero-subtitle">From language semantics and JVM internals to production-grade applications, evidence-based engineering and Staff-level judgment.</p>
          <div className="stats">
            <div><strong>{roadmap.phases.length}</strong><span>Technical phases</span></div>
            <div><strong>{roadmap.clusters.length}</strong><span>Concept clusters</span></div>
            <div><strong>{roadmap.anchors.length}</strong><span>Scope anchors</span></div>
            <div><strong>{roadmap.hours[0].toLocaleString('en-US')}–{roadmap.hours[1].toLocaleString('en-US')}</strong><span>Core technical hours (estimated)</span></div>
          </div>
          <div className="hero-meta"><span className="planned">Planning baseline</span><span>FacilityFlow · independent Java/Spring project</span><a href={github+'/blob/main/docs/roadmap/MASTER_ROADMAP_V5.md'} target="_blank" rel="noreferrer">Canonical Markdown ↗</a><a href="#blueprint-1.1" onClick={navigate}>Read Cluster 1.1 blueprint →</a></div>
        </section>
        <section className="phase-overview" aria-label="Phase overview">
          <div className="overview-heading"><h2>Learning progression</h2><span>Select a phase to read its full specification.</span></div>
          <div className="phase-list">{roadmap.phases.map(p=><a href={p.href} key={p.id} onClick={navigate}><span className="phase-number">{p.id.padStart(2,'0')}</span><span className="phase-title">{p.title}</span><span className="phase-count">{p.clusters.length} clusters</span><span aria-hidden="true">→</span></a>)}</div>
        </section>
        <article className="prose" aria-label="Complete authoritative master roadmap">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{roadmapText}</ReactMarkdown>
        </article>
        <footer className="reading-footer">Roadmap V5.0 · Canonical source, not completed implementation or learner mastery. <a href="#section-1">Back to roadmap start ↑</a></footer>
        </>}
      </main>
    </div>
  </div>;
}
