import {describe,it,expect} from 'vitest';
import {blueprint,blueprintAnchor,blueprintText,searchBlueprint} from './blueprint';
import {roadmap} from './roadmap';
describe('canonical Cluster 1.1 blueprint',()=>{
  it('derives all six chapters and twenty ordered unique planned parts',()=>{
    expect(blueprint.chapters).toHaveLength(6);
    expect(blueprint.chapters.map(c=>c.parts.length)).toEqual([3,4,4,3,3,3]);
    expect(blueprint.parts.map(p=>p.id)).toEqual(Array.from({length:20},(_,i)=>'1.1.'+(i+1)));
    expect(new Set(blueprint.parts.map(p=>p.href)).size).toBe(20);
  });
  it('maps all six roadmap scope anchors and preserves distinction from part IDs',()=>{
    const scope=roadmap.clusters.find(c=>c.id==='1.1')!;
    expect(scope.anchors).toHaveLength(6);
    for(const a of scope.anchors) expect(blueprintText).toContain('| '+a.id+' |');
    expect(scope.anchors[1]!.href).not.toEqual(blueprint.parts[1]!.href);
    expect(blueprintText).toContain('repository empty');
  });
  it('indexes every chapter, part and section from canonical source',()=>{
    const ids=new Set(blueprintText.split(/\r?\n/).map(blueprintAnchor).filter(Boolean));
    for(const entry of [...blueprint.chapters,...blueprint.parts,...blueprint.sections]) expect(ids.has(entry.href.slice(1))).toBe(true);
    expect(searchBlueprint('1.1.17').some(p=>p.href==='#blueprint-part-1.1.17')).toBe(true);
    expect(searchBlueprint('half-open').some(p=>p.href==='#blueprint-part-1.1.19')).toBe(true);
    expect(searchBlueprint('')).toEqual([]);
  });
  it('specifies evidence and mastery for every part, not authored lesson status',()=>{
    const blocks=blueprintText.split(/^### Part 1\.1\.\d+ — /m).slice(1);
    expect(blocks).toHaveLength(20);
    for(const b of blocks) for(const label of ['**Complete mechanism scope:**','**Planned FacilityFlow evolution and exclusions:**','**Experiment and evidence specification:**','**Failure analysis and alternatives:**','**Visual learning specification:**','**Technical English, interview and engineering communication:**','**Mastery and checkpoint handoff:**']) expect(b).toContain(label);
  });
});
