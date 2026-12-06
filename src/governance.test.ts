import {describe,it,expect} from 'vitest';
import {lessons} from './lessonRegistry';
import {blueprint} from './blueprint';
import provenance from '../docs/governance/LESSON_PROVENANCE.json';
describe('continuity',()=>{it('registry and provenance agree; authored IDs belong to blueprint',()=>{expect(lessons.map(l=>l.id)).toEqual(provenance.lessons.map((l:{id:string})=>l.id));for(const l of lessons)expect(blueprint.parts.some(p=>p.id===l.id)).toBe(true);});});
