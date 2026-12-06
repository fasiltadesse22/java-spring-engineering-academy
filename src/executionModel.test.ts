import {describe,it,expect} from 'vitest';
import {cases,getCase,visibleStages} from './executionModel';
describe('E01 teaching model',()=>{
 it('keeps stale source and artifact revisions separate',()=>{const c=getCase('stale');expect(c.source).toBe('v2');expect(c.artifact).toBe('v1');expect(c.execute).toBe('v1:booking');});
 it('distinguishes syntax/type failure from missing class and entry',()=>{for(const id of ['syntax','type'] as const){expect(visibleStages(id)).toHaveLength(3);expect(getCase(id).stage).toBe('compilation');}for(const id of ['entry','missing'] as const){expect(visibleStages(id)).toHaveLength(4);expect(getCase(id).stage).toBe('launch');}});
 it('distinguishes runtime failure and Java 25 alternative',()=>{expect(getCase('crash').stage).toBe('runtime failure');expect(getCase('compact').execute).toBe('compact entry');expect(cases).toHaveLength(8);});
});
