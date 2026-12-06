import {useState} from 'react';
import {cases,getCase,visibleStages,predictions,type CaseId} from './executionModel';
export default function ExecutionLab(){
 const [selected,setSelected]=useState<CaseId>('fresh');
 const [prediction,setPrediction]=useState('');
 const [step,setStep]=useState(0);
 const [revealed,setRevealed]=useState(false);
 const c=getCase(selected), stages=visibleStages(selected);
 const reset=()=>{setStep(0);setPrediction('');setRevealed(false);};
 return <section className="execution-lab" aria-label="Source to runtime interactive model">
   <div className="eyebrow">CONCEPTUAL MODEL · E01 COMPANION</div>
   <h3>Trace the boundary, not just the error</h3>
   <p>Choose a scenario, predict its terminal boundary, then reveal the pipeline. The stages are a model derived from E01 cases; the browser does not execute Java.</p>
   <label>Scenario<select value={selected} onChange={e=>{setSelected(e.target.value as CaseId);reset();}}>{cases.map(x=><option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
   <fieldset><legend>Predict the terminal boundary</legend><div className="prediction-options">{predictions.map(p=><label key={p}><input type="radio" name="stage-prediction" value={p} checked={prediction===p} onChange={()=>{setPrediction(p);setRevealed(false);setStep(0);}}/>{p}</label>)}</div></fieldset>
   <div className="pipeline" aria-label="Execution stages">{['Source','Compiler','Artifact','Launcher','Execution'].map((name,i)=><div key={name} className={'pipeline-stage '+(revealed&&i<step?'stage-visible':'')}><span className="stage-number">{i+1}</span><strong>{name}</strong><small>{revealed&&i<step?(stages[i]?.value??'not reached'):'Await prediction'}</small></div>)}</div>
   <div className="lab-actions"><button type="button" disabled={!prediction||revealed} onClick={()=>{setRevealed(true);setStep(1);}}>Reveal first stage</button><button type="button" disabled={!revealed||step>=5} onClick={()=>setStep(s=>Math.min(s+1,5))}>Next stage</button><button type="button" onClick={reset}>Reset model</button></div>
   {revealed&&step===5&&<p role="status"><strong>{prediction===c.stage?'Prediction supported':'Compare your prediction'}</strong> — {c.explain} Terminal boundary: {c.stage}.</p>}
   <p className="model-note">Assumptions: isolated clean output for invalid-source cases, fresh class-mode launch, no external dependencies, Java 25. See actual evidence below for observed outputs; no browser simulation is runtime proof.</p>
 </section>;
}
