import {useState} from 'react';
import {kinds,initial,presets,calculate,range,rangePosition,bits,traceCases,type NumericInput,type Kind,type Operator,type Policy} from './numericModel';
export default function NumericLab(){
 const [input,setInput]=useState<NumericInput>(initial);
 const [prediction,setPrediction]=useState('');
 const [revealed,setRevealed]=useState(false);
 const [traceId,setTraceId]=useState<string>(traceCases[0].id);
 const [tracePrediction,setTracePrediction]=useState('');
 const [traceRevealed,setTraceRevealed]=useState(false);
 const result=calculate(input),trace=traceCases.find(c=>c.id===traceId)??traceCases[0];
 function change(next:NumericInput){setInput(next);setPrediction('');setRevealed(false)}
 const valid='error' in result?null:result;
 const operationKind=valid?.operationKind??(input.kind==='long'||input.policy==='widened'?'long':'int');
 const limits=range(operationKind),resultKind=input.policy==='narrow'?input.kind:operationKind;
 return <section className="execution-lab numeric-lab" aria-label="Numeric range and promotion lab">
 <div className="eyebrow">CONCEPTUAL MODEL · E04 COMPANION</div><h3>Predict the operation, not just the destination</h3>
 <p>Two operands of the same selected integral type. Ordinary operators promote narrow types to int; widened mode converts to long before arithmetic. Checked mode models matching Math exact operations, narrow mode converts the ordinary result back to the declared type. No floating point, mixed types or physical memory claims.</p>
 <div className="namespace-presets">{presets.map(p=><button type="button" key={p.label} onClick={()=>change(p.value)}>{p.label}</button>)}</div>
 <div className="namespace-inputs">
 <div><label htmlFor="numeric-kind">Operand type</label><select id="numeric-kind" aria-label="Operand type" value={input.kind} onChange={e=>change({...input,kind:e.target.value as Kind})}>{kinds.map(k=><option key={k}>{k}</option>)}</select></div>
 <div><label htmlFor="numeric-operator">Operator</label><select id="numeric-operator" aria-label="Operator" value={input.operator} onChange={e=>change({...input,operator:e.target.value as Operator})}>{['+','-','*','/','%'].map(o=><option key={o}>{o}</option>)}</select></div>
 <div><label htmlFor="numeric-left">Left value</label><input id="numeric-left" value={input.left} onChange={e=>change({...input,left:e.target.value})}/></div>
 <div><label htmlFor="numeric-right">Right value</label><input id="numeric-right" value={input.right} onChange={e=>change({...input,right:e.target.value})}/></div>
 <div><label htmlFor="numeric-policy">Arithmetic policy</label><select id="numeric-policy" aria-label="Arithmetic policy" value={input.policy} onChange={e=>change({...input,policy:e.target.value as Policy})}><option value="ordinary">Ordinary arithmetic</option><option value="widened">Widen operands to long</option><option value="checked">Checked exact arithmetic</option><option value="narrow">Ordinary then explicit narrow</option></select></div>
 </div>
 <p>Promoted operation: <strong>{operationKind}</strong> · Destination: <strong>{resultKind}</strong></p>
 <div className="numeric-range"><div className="numeric-range-labels"><span>MIN {limits.min.toString()}</span><span>MAX {limits.max.toString()}</span></div><div className="numeric-track" aria-label="Promoted value range">{revealed&&valid&&valid.intermediate!==null&&<span className="numeric-marker" style={{left:rangePosition(valid.intermediate,operationKind)+'%'}}/>}</div><p className="model-note">Linear conceptual range; marker shows promoted result after ordinary wrapping. Nearby extreme values may share a pixel.</p></div>
 {'error' in result&&<p role="alert">{result.error}</p>}
 <label htmlFor="numeric-prediction">Predict result (integer or ArithmeticException)</label><input className="numeric-answer" id="numeric-prediction" value={prediction} onChange={e=>{setPrediction(e.target.value);setRevealed(false)}}/>
 <div className="lab-actions"><button disabled={!valid||!prediction.trim()||revealed} onClick={()=>setRevealed(true)}>Reveal arithmetic</button><button onClick={()=>change(initial)}>Reset arithmetic</button></div>
 {revealed&&valid&&<div role="status"><p><strong>{prediction.trim()===(valid.exception?'ArithmeticException':valid.result?.toString())?'Prediction supported':'Compare your prediction'}</strong></p><p>Mathematical operation: {valid.exact?.toString()??'undefined (zero divisor)'}</p><p>Result: <strong>{valid.exception?'ArithmeticException':valid.result?.toString()}</strong></p><p>Operation overflow: {valid.overflow?'yes':'no'} · Destination narrowing changed value: {valid.narrowing?'yes':'no'}</p><p>Left operand encoding: <code className="numeric-bits">{bits(valid.left,input.kind)}</code></p><p>Right operand encoding: <code className="numeric-bits">{bits(valid.right,input.kind)}</code></p>{valid.intermediate!==null&&<p>Intermediate ({operationKind}): {valid.intermediate.toString()} · <code className="numeric-bits">{bits(valid.intermediate,operationKind)}</code></p>}{valid.result!==null&&<p>Destination ({resultKind}): {valid.result.toString()} · <code className="numeric-bits">{bits(valid.result,resultKind)}</code></p>}<p className="model-note">Mathematical bit encodings only. Widening does not restore lost bits; range and domain checks remain separate.</p></div>}
 <h3>Evaluation order and side effects</h3><p>mark(n) appends n to a trace and returns n; touched() increments a counter and returns true. Predict value:trace, boolean:call-count, first:second:final, or index:first:second.</p>
 <label htmlFor="numeric-trace-case">Expression scenario</label><select id="numeric-trace-case" aria-label="Expression scenario" value={traceId} onChange={e=>{setTraceId(e.target.value);setTracePrediction('');setTraceRevealed(false)}}>{traceCases.map(c=><option value={c.id} key={c.id}>{c.label}</option>)}</select>
 <label htmlFor="numeric-trace-prediction">Predict expression and state</label><input className="numeric-answer" id="numeric-trace-prediction" value={tracePrediction} onChange={e=>{setTracePrediction(e.target.value);setTraceRevealed(false)}}/>
 <div className="lab-actions"><button disabled={!tracePrediction.trim()||traceRevealed} onClick={()=>setTraceRevealed(true)}>Reveal expression</button><button onClick={()=>{setTraceId(traceCases[0].id);setTracePrediction('');setTraceRevealed(false)}}>Reset expression</button></div>
 {traceRevealed&&<p role="status"><strong>{tracePrediction.trim()===trace.result?'Prediction supported':'Compare your prediction'} — {trace.result}</strong>. {trace.explanation}</p>}
 <p className="model-note">Browser BigInt models exact integral arithmetic and fixed-width conversion. Actual Java execution is recorded separately in E04.</p></section>
}
