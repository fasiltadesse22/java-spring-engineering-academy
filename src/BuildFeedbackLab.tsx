import {useState} from 'react';
import {cases,stages,outcomes,getBuildCase,requiredGate,type CaseId} from './buildFeedbackModel';
export default function BuildFeedbackLab(){
 const [id,setId]=useState<CaseId>('full');
 const [prediction,setPrediction]=useState('');
 const [step,setStep]=useState(0);
 const c=getBuildCase(id);
 function reset(){setStep(0);setPrediction('')}
 return <section className="execution-lab" aria-label="Build feedback timeline">
 <div className="eyebrow">CONCEPTUAL MODEL · E03 COMPANION</div><h3>Predict the first failed boundary</h3>
 <p>Choose a controlled scenario, predict its outcome, then reveal the build timeline. Model assumes this project's ordinary lifecycle and fixed two-case suite. It does not run Maven.</p>
 <label htmlFor="build-case">Build scenario</label><select id="build-case" aria-label="Build scenario" value={id} onChange={e=>{setId(e.target.value as CaseId);reset()}}>{cases.map(x=><option key={x.id} value={x.id}>{x.label}</option>)}</select>
 <p><code>./mvnw {c.command}</code></p>
 <fieldset><legend>Predict the outcome</legend><div className="prediction-options">{outcomes.map(o=><label key={o}><input type="radio" name="build-prediction" checked={prediction===o} onChange={()=>{setPrediction(o);setStep(0)}}/>{o}</label>)}</div></fieldset>
 <div className="pipeline" aria-label="Build stages">{stages.map((name,i)=><div key={name} className={'pipeline-stage '+(i<step?'stage-visible':'')}><span className="stage-number">{i+1}</span><strong>{name}</strong><small>{i<step?c.steps[i]:'Await prediction'}</small></div>)}</div>
 <div className="lab-actions"><button disabled={!prediction||step>0} onClick={()=>setStep(1)}>Reveal first stage</button><button disabled={step===0||step>=stages.length} onClick={()=>setStep(s=>Math.min(s+1,stages.length))}>Next stage</button><button onClick={reset}>Reset build</button></div>
 {step===stages.length&&<div role="status"><p><strong>{prediction===c.outcome?'Prediction supported':'Compare your prediction'} — {c.outcome}</strong></p><p>Process exit: {c.exit}. Report: {c.freshness}.</p>{c.freshness!=='absent'?<table><thead><tr>{['Tests','Failures','Errors','Skipped'].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody><tr>{c.counts.map((n,i)=><td key={i}>{n}</td>)}</tr></tbody></table>:<p>No test XML report was produced.</p>}<p>{c.reason}</p><p><strong>Required full regression gate:</strong> {requiredGate(id)?'passes in this model':'not satisfied'}</p></div>}
 <p className="model-note">Counts and outcomes model the observed E03 controls; the report panel is a reconstruction, not live XML. A stale report does not certify the current revision. Real CI checks suite identity in addition to counts.</p></section>
}
