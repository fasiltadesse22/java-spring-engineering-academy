import { describe,it,expect } from 'vitest';
import { roadmap, roadmapText, anchorForLine, parseRoadmap, searchRoadmap } from './roadmap';

describe('canonical V5 roadmap index',()=>{
  it('preserves the actual 9 phases, 40 clusters and 228 scope anchors',()=>{
    expect(roadmap.phases).toHaveLength(9);
    expect(roadmap.clusters).toHaveLength(40);
    expect(roadmap.anchors).toHaveLength(228);
    expect(roadmap.sections).toHaveLength(13);
    expect(roadmap.hours).toEqual([1265,1870]);
  });
  it('assigns every cluster and anchor to its correct parent with unique links',()=>{
    const hrefs=[...roadmap.sections,...roadmap.phases,...roadmap.clusters,...roadmap.anchors].map(e=>e.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
    for(const p of roadmap.phases) for(const c of p.clusters) {
      expect(c.id.startsWith(p.id+'.')).toBe(true);
      expect(c.effort).toBeDefined();
      expect(c.anchors.length).toBeGreaterThan(0);
      for(const a of c.anchors) expect(a.id.startsWith(c.id+'.')).toBe(true);
    }
    const sourceIds=new Set(roadmapText.split(/\r?\n/).map(anchorForLine).filter(Boolean));
    for(const href of hrefs) expect(sourceIds.has(href.slice(1))).toBe(true);
  });
  it('finds scope and cluster queries, and handles empty searches',()=>{
    expect(searchRoadmap('selector').some(x=>x.href==='#cluster-3.4')).toBe(true);
    expect(searchRoadmap('6.5.5').some(x=>x.href==='#scope-6.5.5')).toBe(true);
    expect(searchRoadmap('')).toEqual([]);
    expect(searchRoadmap('zz-no-such-scope')).toEqual([]);
  });
  it('does not treat reference sections as curriculum phases',()=>{
    const fixture='## 6. Complete technical curriculum\n### Phase 1 — Test\n#### Cluster 1.1 — Sample\n- 1.1.1 First\n## 7. Other\n### Phase 2 — Not curriculum';
    expect(parseRoadmap(fixture).phases).toHaveLength(1);
  });
});
