export const stages=['Main compile','Test compile','Discovery','Execution','Report'] as const;
export const outcomes=['full pass','selected pass','assertion failure','compile failure','skipped','no selection'] as const;
export const cases=[
 {id:'full',label:'Clean full regression',command:'clean test',outcome:'full pass',exit:0,counts:[2,0,0,0],freshness:'fresh',steps:['passed','passed','2 cases selected','2 passed','2 fresh passing cases'],reason:'Both required tests executed; confirm identity and scope.'},
 {id:'selected',label:'Focused helper test',command:'clean test -Dtest=FacilityFlowTest',outcome:'selected pass',exit:0,counts:[1,0,0,0],freshness:'fresh',steps:['passed','passed','1 case selected','1 passed','1 fresh passing case'],reason:'A targeted pass does not verify the launch test.'},
 {id:'assertion',label:'Incorrect expected value',command:'clean test',outcome:'assertion failure',exit:1,counts:[2,1,0,0],freshness:'fresh',steps:['passed','passed','2 cases selected','1 failed, 1 passed','fresh failure report'],reason:'Compilation succeeded; actual JUnit assertion failed.'},
 {id:'stale',label:'Invalid source after previous pass, no clean',command:'test',outcome:'compile failure',exit:1,counts:[2,0,0,0],freshness:'stale',steps:['failed','not reached','not reached','not reached','old reports retained'],reason:'Old green reports belong to a previous invocation. No tests ran now.'},
 {id:'cleanCompile',label:'Same invalid source with clean',command:'clean test',outcome:'compile failure',exit:1,counts:[0,0,0,0],freshness:'absent',steps:['failed','not reached','not reached','not reached','no report'],reason:'Clean removes old output; compilation still fails.'},
 {id:'skip',label:'Skip execution',command:'clean test -DskipTests',outcome:'skipped',exit:0,counts:[0,0,0,0],freshness:'absent',steps:['passed','passed','bypassed','not executed','no report'],reason:'Test bytecode exists, but no assertion executed.'},
 {id:'missing',label:'Unmatched selector',command:'clean test -Dtest=NonexistentTest',outcome:'no selection',exit:1,counts:[0,0,0,0],freshness:'absent',steps:['passed','passed','no match','not executed','no report'],reason:'Explicit missing-selection gate rejects zero matches.'}
] as const;
export type CaseId=typeof cases[number]['id'];
export function getBuildCase(id:CaseId){return cases.find(c=>c.id===id)??cases[0]}
export function requiredGate(id:CaseId){const c=getBuildCase(id);return c.exit===0&&c.freshness==='fresh'&&c.counts[0]===2&&c.counts.slice(1).every(n=>n===0);}
export const buildInterviewItems=[
 {question:'Maven exits zero but no current test reports exist. What evidence would establish that required cases ran?',hint:'Inspect the phase, skip configuration, actual case names and fresh reports; separate exit from execution.',criteria:'Explain why old reports and a passing selected test cannot establish full regression.'},
 {question:'Contrast a compiler diagnostic and a JUnit expected/actual mismatch. Which stages and evidence differ?',hint:'Locate the first failing goal and distinguish artifact generation, discovery, and assertion execution.',criteria:'Explain both paths, report freshness and correction based on independent contract.'},
 {question:'Helper assertion passes, but main prints the wrong message. How do you verify the entry boundary?',hint:'Use a separate process or justified output capture, with an independent expected value and bounded execution.',criteria:'Separate helper and launch contracts; discuss large output pipe risk and test scope.'}
];
