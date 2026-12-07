import {describe,it,expect} from 'vitest';
import {getBuildCase,requiredGate,cases} from './buildFeedbackModel';
describe('E03 teaching model',()=>{
 it('separates selected and full regression',()=>{expect(requiredGate('full')).toBe(true);expect(requiredGate('selected')).toBe(false);expect(getBuildCase('selected').counts[0]).toBe(1)});
 it('does not treat stale green report as current pass',()=>{const c=getBuildCase('stale');expect(c.exit).toBe(1);expect(c.counts).toEqual([2,0,0,0]);expect(c.freshness).toBe('stale');expect(requiredGate('stale')).toBe(false);expect(getBuildCase('cleanCompile').freshness).toBe('absent')});
 it('distinguishes assertion, skip and unmatched selection',()=>{expect(getBuildCase('assertion').counts).toEqual([2,1,0,0]);expect(getBuildCase('skip').exit).toBe(0);expect(requiredGate('skip')).toBe(false);expect(getBuildCase('missing').exit).toBe(1);expect(cases).toHaveLength(7)});
});
