export type Stage='compile'|'runtime';
export type LookupInput={stage:Stage;roots:string;packageName:string;typeName:string;reference:'qualified'|'wildcards'};
export type Outcome='found'|'missing'|'ambiguous'|'inaccessible';
const files:Record<string,{accessible:boolean}>={'lib/booking/api/Resource.class':{accessible:true},'lib/booking/api/Internal.class':{accessible:false},'lib/audit/api/Resource.class':{accessible:true},'app/client/Main.class':{accessible:true}};
export const initial:LookupInput={stage:'compile',roots:'lib',packageName:'booking.api',typeName:'Resource',reference:'qualified'};
export function resolveType(input:LookupInput){
 const roots=input.roots.split(':').map(r=>r.trim().replace(/\/+$/,'')).filter(Boolean);
 const wildcard=input.stage==='compile'&&input.reference==='wildcards';
 const names=wildcard?['booking.api.'+input.typeName,'audit.api.'+input.typeName]:[(input.packageName?input.packageName+'.':'')+input.typeName];
 const candidates=names.flatMap(name=>roots.map(root=>{const path=root+'/'+name.replace(/\./g,'/')+'.class';return {name,root,path,present:!!files[path],accessible:files[path]?.accessible??false};}));
 const matched=names.filter(name=>candidates.some(c=>c.name===name&&c.present));
 const available=matched.filter(name=>candidates.some(c=>c.name===name&&c.present&&c.accessible));
 let outcome:Outcome;
 if(wildcard&&available.length>1)outcome='ambiguous';
 else if(matched.length===0)outcome='missing';
 else if(input.stage==='compile'&&available.length===0)outcome='inaccessible';
 else outcome='found';
 return {candidates,outcome,names};
}
export function resolveModule(provider:boolean,reads:boolean,exports:boolean){
 if(!provider)return 'missing provider';
 if(!reads)return 'not readable';
 if(!exports)return 'not exported';
 return 'accessible';
}
export const namespaceInterviewItems=[
 {question:'output/com/example/Task.class exists; java -cp output/com/example com.example.Task fails. Derive the correct root and diagnostic evidence.',hint:'Separate the binary name from its relative path; compare candidate paths from the configured root. A dependent class can fail later even when Task is present.',criteria:'Identify the actual root, launch name, artifact path and distinguish initial lookup from dependency linkage.'},
 {question:'Two on-demand imports contribute a public Resource type. What changes if you use two single-type imports or a qualified name?',hint:'List applicable simple-name candidates and check the source declaration rules separately from artifact availability.',criteria:'Distinguish ambiguity at use, conflicting explicit imports, qualified naming and accessibility.'},
 {question:'A public provider type is unavailable to a named module, despite the provider being on the module path. What independent gates would you inspect?',hint:'Check observability/resolution, readability, export of the requested package and ordinary access. Presence does not imply readability.',criteria:'Explain requires versus exports, distinguish named from classpath mode, and defend a scoped correction.'}
];
