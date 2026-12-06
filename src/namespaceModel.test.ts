import {describe,it,expect} from 'vitest';
import {initial,resolveType,resolveModule} from './namespaceModel';
describe('namespace teaching model',()=>{
 it('maps declared top-level name to a path relative to the root',()=>{expect(resolveType(initial).outcome).toBe('found');expect(resolveType(initial).candidates[0]?.path).toBe('lib/booking/api/Resource.class');const wrong=resolveType({...initial,roots:'lib/booking/api'});expect(wrong.outcome).toBe('missing');expect(wrong.candidates[0]?.path).toBe('lib/booking/api/booking/api/Resource.class');});
 it('distinguishes missing provider, wildcard ambiguity and package access',()=>{expect(resolveType({...initial,reference:'wildcards'}).outcome).toBe('ambiguous');expect(resolveType({...initial,typeName:'Internal'}).outcome).toBe('inaccessible');expect(resolveType({...initial,stage:'runtime',roots:'app'}).outcome).toBe('missing');expect(resolveType({...initial,stage:'runtime',typeName:'Internal'}).outcome).toBe('found');});
 it('handles multiple roots and editable names',()=>{const r=resolveType({...initial,stage:'runtime',roots:'app:lib',packageName:'audit.api'});expect(r.outcome).toBe('found');expect(r.candidates.map(c=>c.present)).toEqual([false,true]);expect(resolveType({...initial,roots:''}).outcome).toBe('missing');});
 it('separates module gates',()=>{expect(resolveModule(false,true,true)).toBe('missing provider');expect(resolveModule(true,false,true)).toBe('not readable');expect(resolveModule(true,true,false)).toBe('not exported');expect(resolveModule(true,true,true)).toBe('accessible');});
});
