import manuscript from '../docs/lessons/1.1.1-source-compilation-launch.md?raw';
export type Lesson = {id:string;title:string;href:string;manuscript:string;projectSha:string};
export const lessons:Lesson[]=[{id:'1.1.1',title:'Source, compilation, launch and the first FacilityFlow checkpoint',href:'#lesson-1.1.1',manuscript,projectSha:'78084151efd70216b50a6e9964ea5ed984411c3c'}];
export function getLesson(id:string){return lessons.find(l=>l.id===id);}
export function searchLessons(query:string){const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean);return terms.length?lessons.filter(l=>terms.every(t=>(l.id+' '+l.title+' lesson').toLowerCase().includes(t))).map(l=>({id:l.id,title:l.title,href:l.href,kind:'Authored lesson'})):[];}
