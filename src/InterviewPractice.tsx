import {useState} from 'react';
export type InterviewItem={question:string;hint:string;criteria:string};
const defaultItems:InterviewItem[]=[
 {question:'Changed source, old output: distinguish two plausible causes and choose evidence.',hint:'Compare source and artifact identity, actual classpath and fresh process. Which variable did the stale-artifact control change?',criteria:'Explain the separate lifecycles, use a discriminating experiment, state what a successful launch does not prove.'},
 {question:'A method is legal Java but the launcher reports no main. How can that happen on Java 25?',hint:'Compilation checks the method declaration; launch uses a separate candidate-main contract. Consider void result and the Java 25 parameter/access rules.',criteria:'Distinguish static validity from eligibility; handle a no-argument instance entry follow-up.'},
 {question:'Build succeeds on JDK 25; deployment uses an older runtime. What do you inspect first?',hint:'Inspect actual launcher version, class-file target, release configuration and dependency/API availability.',criteria:'Distinguish target from supported API, record exact artifact and runtime, propose bounded verification.'}
];
function Attempt({item,index}:{item:InterviewItem;index:number}){
 const [answer,setAnswer]=useState('');const [show,setShow]=useState(false);
 return <section className="attempt"><h4>Interview {index+1}</h4><p>{item.question}</p><label>Your reasoning<textarea value={answer} onChange={e=>{setAnswer(e.target.value);setShow(false);}} rows={4}/></label><div className="lab-actions"><button disabled={!answer.trim()} onClick={()=>setShow(true)}>Reveal reasoning criteria</button><button onClick={()=>{setAnswer('');setShow(false);}}>Clear attempt</button></div>{show&&<div role="status"><p>{item.hint}</p><p><strong>Evaluate:</strong> {item.criteria}</p></div>}</section>;
}
export default function InterviewPractice({items=defaultItems}:{items?:InterviewItem[]}={}){return <section className="interview-practice" aria-label="Interview attempt and reveal"><h3>Practice before revealing criteria</h3><p>Write or speak your answer first. This self-review does not automatically assess your technical or spoken mastery.</p>{items.map((item,index)=><Attempt key={index} item={item} index={index}/>)}</section>;}
