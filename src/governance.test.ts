import {describe,it,expect} from 'vitest';
import {lessons} from './lessonRegistry';
import {blueprint} from './blueprint';
import provenance from '../docs/governance/LESSON_PROVENANCE.json';
describe('continuity',()=>{
 it('registry and provenance agree and authored IDs belong to blueprint',()=>{expect(lessons.map(l=>l.id)).toEqual(provenance.lessons.map(l=>l.id));for(const l of lessons){expect(blueprint.parts.some(p=>p.id===l.id)).toBe(true);expect(l.projectSha).toMatch(/^[a-f0-9]{40}$/);expect(provenance.lessons.find(p=>p.id===l.id)?.projectSha).toBe(l.projectSha);expect(l.manuscript).toContain(l.projectSha);}});
 it('keeps lesson IDs distinct from roadmap/blueprint anchors and includes mandatory coverage',()=>{const l=lessons[0]!;expect(l.href).toBe('#lesson-1.1.1');for(const term of ['E01','compile-time','Java 25','Maven','JUnit','Technical English','Interview','Mastery','CAFEBABE','1.1.2']) expect(l.manuscript.toLowerCase()).toContain(term.toLowerCase());});
 it('preserves scoped manuscript markers and namespace coverage',()=>{expect(lessons.map(l=>l.id)).toEqual(['1.1.1','1.1.2','1.1.3']);for(const l of lessons){expect(l.manuscript.split(l.interactiveMarker)).toHaveLength(2);expect(l.manuscript.split(l.assessmentHeading)).toHaveLength(2);expect(l.href).toBe('#lesson-'+l.id);}const l=lessons[1]!;for(const term of ['E02','compilation unit','binary name','classpath','NoClassDefFoundError','requires','exports','unnamed module','Technical English','Interview','Mastery','1.1.3'])expect(l.manuscript.toLowerCase()).toContain(term.toLowerCase());});
 it('covers E03 and preserves exact lesson boundaries',()=>{const l=lessons[2]!;for(const term of ['E03','Maven Wrapper','test scope','arrange','discovery','Surefire','stale','debugger','Technical English','Interview','Mastery','1.1.4'])expect(l.manuscript.toLowerCase()).toContain(term.toLowerCase());expect(l.nextPart).toBe('1.1.4');});
});
