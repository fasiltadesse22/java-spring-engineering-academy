import {useState} from 'react';
import {initial,resolveType,resolveModule,type LookupInput,type Outcome} from './namespaceModel';
const scenarios:{label:string;value:LookupInput}[]=[
 {label:'Correct compiler root',value:initial},
 {label:'Wrong package-leaf root',value:{...initial,roots:'lib/booking/api'}},
 {label:'Two wildcard imports',value:{...initial,reference:'wildcards'}},
 {label:'Package-private type',value:{...initial,typeName:'Internal'}},
 {label:'Runtime main lookup',value:{stage:'runtime',roots:'app:lib',packageName:'client',typeName:'Main',reference:'qualified'}},
 {label:'Runtime missing provider',value:{...initial,stage:'runtime',roots:'app'}}
];
export default function NamespaceLab(){
 const [input,setInput]=useState<LookupInput>(initial);
 const [prediction,setPrediction]=useState<Outcome|''>('');
 const [revealed,setRevealed]=useState(false);
 const [provider,setProvider]=useState(true);
 const [reads,setReads]=useState(true);
 const [exports,setExports]=useState(true);
 const [modulePrediction,setModulePrediction]=useState('');
 const [moduleRevealed,setModuleRevealed]=useState(false);
 const result=resolveType(input), moduleResult=resolveModule(provider,reads,exports);
 function change(next:LookupInput){setInput(next);setPrediction('');setRevealed(false);}
 function changeModule(setter:(v:boolean)=>void,value:boolean){setter(value);setModulePrediction('');setModuleRevealed(false);}
 return <section className="execution-lab namespace-lab" aria-label="Namespace and classpath resolver">
 <div className="eyebrow">CONCEPTUAL MODEL · E02 COMPANION</div><h3>Trace a name to its candidate artifact</h3>
 <p>Assume ordinary top-level classes in the fixed directory tree, no custom loaders, archives, shadowing or platform types. Runtime mode checks binary presence only; actual accessibility, verification and linkage are separate. Wildcard mode assumes both packages in the fixture; it models the simple-name collision, not full import validation.</p>
 <div className="namespace-presets">{scenarios.map(s=><button type="button" key={s.label} onClick={()=>change(s.value)}>{s.label}</button>)}</div>
 <div className="namespace-inputs"><label>Resolution stage<select value={input.stage} onChange={e=>change({...input,stage:e.target.value as LookupInput['stage'],reference:'qualified'})}><option value="compile">Compiler type lookup</option><option value="runtime">Runtime binary lookup</option></select></label>
 <label>Classpath roots (colon separated)<input value={input.roots} onChange={e=>change({...input,roots:e.target.value})}/></label>
 <label>Package name<input disabled={input.reference==='wildcards'} value={input.packageName} onChange={e=>change({...input,packageName:e.target.value})}/></label>
 <label>Simple type name<input value={input.typeName} onChange={e=>change({...input,typeName:e.target.value})}/></label>
 <label>Reference style<select disabled={input.stage==='runtime'} value={input.reference} onChange={e=>change({...input,reference:e.target.value as LookupInput['reference']})}><option value="qualified">Qualified or explicit import</option><option value="wildcards">booking.api.* + audit.api.*</option></select></label></div>
 <div className="namespace-flow"><div><small>Requested name(s)</small><strong>{result.names.join(' / ')}</strong></div><span aria-hidden="true">→</span><div><small>Configured roots</small><strong>{input.roots||'(none)'}</strong></div><span aria-hidden="true">→</span><div><small>Fixture artifact tree</small><code>lib/booking/api/Resource.class</code><code>lib/booking/api/Internal.class</code><code>lib/audit/api/Resource.class</code><code>app/client/Main.class</code></div></div>
 <fieldset><legend>Predict the resolution outcome</legend><div className="prediction-options">{(['found','missing','ambiguous','inaccessible'] as const).filter(o=>input.stage==='compile'||o==='found'||o==='missing').map(o=><label key={o}><input type="radio" name="namespace-prediction" checked={prediction===o} onChange={()=>{setPrediction(o);setRevealed(false);}}/>{o}</label>)}</div></fieldset>
 <div className="lab-actions"><button type="button" disabled={!prediction||revealed} onClick={()=>setRevealed(true)}>Reveal lookup</button><button type="button" onClick={()=>change(initial)}>Reset resolver</button></div>
 {revealed&&<div role="status"><p><strong>{prediction===result.outcome?'Prediction supported':'Compare your prediction'} — {result.outcome}</strong></p><div className="table-scroll"><table><thead><tr><th>Candidate path</th><th>Result</th></tr></thead><tbody>{result.candidates.map((c,i)=><tr key={i}><td><code>{c.path}</code></td><td>{!c.present?'Absent':input.stage==='compile'&&!c.accessible?'Present, package-private':'Present'}</td></tr>)}</tbody></table></div>{result.candidates.length===0&&<p>No root was supplied in this model.</p>}<p>{result.outcome==='ambiguous'?'Two accessible candidates share a simple name; qualify one or choose a single explicit import.':result.outcome==='missing'?'The requested binary path is absent from the configured roots.':result.outcome==='inaccessible'?'A binary exists but ordinary cross-package source access is denied.':'The restricted lookup found a matching binary; this does not prove successful linkage or execution.'}</p></div>}
 <h3>Named-module access gates</h3><p>Assume an ordinary compile-time cross-module reference to a public type in booking.lib. Toggle whether the provider is observable, the consumer reads it, and its package is exported. This intentionally simplifies the module graph.</p>
 <div className="namespace-flow"><div><small>Consumer</small><strong>client.app</strong><label><input type="checkbox" checked={reads} onChange={e=>changeModule(setReads,e.target.checked)}/> reads booking.lib</label></div><span aria-hidden="true">→</span><div><small>Provider</small><strong>booking.lib</strong><label><input type="checkbox" checked={provider} onChange={e=>changeModule(setProvider,e.target.checked)}/> observable</label></div><span aria-hidden="true">→</span><div><small>Package API</small><strong>booking.api.Resource</strong><label><input type="checkbox" checked={exports} onChange={e=>changeModule(setExports,e.target.checked)}/> exported to consumer</label></div></div>
 <label htmlFor="module-access-prediction">Predict module access</label><select id="module-access-prediction" aria-label="Predict module access" value={modulePrediction} onChange={e=>{setModulePrediction(e.target.value);setModuleRevealed(false);}}><option value="">Choose outcome</option>{['missing provider','not readable','not exported','accessible'].map(o=><option key={o}>{o}</option>)}</select>
 <div className="lab-actions"><button type="button" disabled={!modulePrediction||moduleRevealed} onClick={()=>setModuleRevealed(true)}>Reveal module result</button><button type="button" onClick={()=>{setProvider(true);setReads(true);setExports(true);setModulePrediction('');setModuleRevealed(false);}}>Reset modules</button></div>
 {moduleRevealed&&<p role="status"><strong>{modulePrediction===moduleResult?'Prediction supported':'Compare your prediction'} — {moduleResult}</strong>. Presence, readability and export are independent requirements; ordinary type/member access still applies.</p>}
 <p className="model-note">The browser does not invoke javac or java. Compare with the actual E02 command and output evidence below.</p></section>;
}
