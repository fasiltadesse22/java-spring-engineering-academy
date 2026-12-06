export const cases = [
  {id:'fresh',label:'Fresh compilation',source:'v1',artifact:'v1',compile:'0 · emits Probe.class',launch:'0 · class found and main eligible',execute:'v1:booking',stage:'execution',explain:'The source and emitted artifact match. The selected class executes its entry and receives booking.'},
  {id:'stale',label:'Edit source without recompiling',source:'v2',artifact:'v1',compile:'not run · old artifact retained',launch:'0 · old class found and main eligible',execute:'v1:booking',stage:'execution',explain:'Class-mode launch selects the existing class file, not the edited source.'},
  {id:'syntax',label:'Invalid syntax in clean directory',source:'int x = ;',artifact:'none',compile:'1 · illegal start of expression',launch:'not attempted',execute:'not reached',stage:'compilation',explain:'Grammar fails before a new class artifact is emitted. This assumes a fresh output directory.'},
  {id:'type',label:'Invalid assignment type',source:'int x = "text";',artifact:'none',compile:'1 · incompatible types',launch:'not attempted',execute:'not reached',stage:'compilation',explain:'Syntax is structurally valid, but the assignment does not satisfy the type rules.'},
  {id:'entry',label:'Legal method, invalid entry signature',source:'int main(String[] args)',artifact:'NoEntry.class',compile:'0 · emits class',launch:'1 · no eligible main',execute:'not reached',stage:'launch',explain:'A legal method declaration need not satisfy the launcher entry contract.'},
  {id:'missing',label:'Wrong binary name / missing class',source:'valid Probe',artifact:'Probe.class (not Absent)',compile:'0 · Probe exists',launch:'1 · Absent not found',execute:'not reached',stage:'launch',explain:'The requested binary name is absent from the selected search context.'},
  {id:'crash',label:'Exception after entering main',source:'throws IllegalStateException',artifact:'Crash.class',compile:'0 · emits class',launch:'class found · main eligible',execute:'1 · stderr entered main / exception',stage:'runtime failure',explain:'The runtime reaches main and encounters an intentional failure; the harness observes a nonzero process exit.'},
  {id:'compact',label:'Java 25 compact instance main',source:'void main() { … }',artifact:'Compact.class',compile:'0 · emits class',launch:'0 · eligible Java 25 entry',execute:'compact entry',stage:'execution',explain:'Java 25 accepts this entry shape without preview flags; older versions differ.'}
] as const;
export type CaseId = typeof cases[number]['id'];
export const predictions = ['compilation','launch','runtime failure','execution'] as const;
export function getCase(id:CaseId){return cases.find(c=>c.id===id)??cases[0];}
export function visibleStages(id:CaseId){
 const c=getCase(id);
 const all=[{name:'Source',value:c.source},{name:'Compiler',value:c.compile},{name:'Artifact',value:c.artifact},{name:'Launcher',value:c.launch},{name:'Execution',value:c.execute}];
 return c.stage==='compilation'?all.slice(0,3):c.stage==='launch'?all.slice(0,4):all;
}
