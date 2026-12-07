export const kinds=['byte','short','char','int','long'] as const;
export type Kind=typeof kinds[number];
export type Operator='+'|'-'|'*'|'/'|'%';
export type Policy='ordinary'|'widened'|'checked'|'narrow';
export const widths:Record<Kind,number>={byte:8,short:16,char:16,int:32,long:64};
export function range(kind:Kind){const n=BigInt(widths[kind]);return kind==='char'?{min:0n,max:(1n<<n)-1n}:{min:-(1n<<(n-1n)),max:(1n<<(n-1n))-1n};}
export function fits(value:bigint,kind:Kind){const r=range(kind);return value>=r.min&&value<=r.max}
export function wrap(value:bigint,kind:Kind){const mod=1n<<BigInt(widths[kind]);const b=((value%mod)+mod)%mod;return kind==='char'||b<=range(kind).max?b:b-mod}
export function bits(value:bigint,kind:Kind){return BigInt.asUintN(widths[kind],value).toString(2).padStart(widths[kind],'0')}
export type NumericInput={kind:Kind;left:string;right:string;operator:Operator;policy:Policy};
export const initial:NumericInput={kind:'int',left:'2147483647',right:'1',operator:'+',policy:'ordinary'};
export function calculate(input:NumericInput){
 const {kind,operator,policy}=input;const operationKind:Kind=kind==='long'||policy==='widened'?'long':'int';
 if(!/^[+-]?\d{1,20}$/.test(input.left)||!/^[+-]?\d{1,20}$/.test(input.right))return {error:'Enter whole decimal integers within the selected operand range.'} as const;
 const left=BigInt(input.left),right=BigInt(input.right);
 if(!fits(left,kind)||!fits(right,kind))return {error:'An operand is outside its declared type range.'} as const;
 if(policy==='checked'&&operator==='%')return {error:'No Math.remainderExact operation; select ordinary remainder.'} as const;
 if((operator==='/'||operator==='%')&&right===0n)return {left,right,operationKind,exception:true,result:null,exact:null,intermediate:null,overflow:false,narrowing:false} as const;
 const exact=operator==='+'?left+right:operator==='-'?left-right:operator==='*'?left*right:operator==='/'?left/right:left%right;
 const overflow=!fits(exact,operationKind);
 if(policy==='checked'&&overflow)return {left,right,operationKind,exception:true,result:null,exact,intermediate:null,overflow,narrowing:false} as const;
 const intermediate=wrap(exact,operationKind),result=policy==='narrow'?wrap(intermediate,kind):intermediate;
 return {left,right,operationKind,exception:false,result,exact,intermediate,overflow,narrowing:policy==='narrow'&&result!==intermediate} as const;
}
export function rangePosition(value:bigint,kind:Kind){const r=range(kind);return Math.max(0,Math.min(100,Number((value-r.min)*10000n/(r.max-r.min))/100))}
export const presets:{label:string;value:NumericInput}[]=[
 {label:'int MAX + 1',value:initial},
 {label:'Widen before add',value:{...initial,policy:'widened'}},
 {label:'Checked addition',value:{...initial,policy:'checked'}},
 {label:'byte narrowing',value:{kind:'byte',left:'120',right:'10',operator:'+',policy:'narrow'}},
 {label:'MIN / -1',value:{kind:'int',left:'-2147483648',right:'-1',operator:'/',policy:'ordinary'}},
 {label:'Signed remainder',value:{kind:'int',left:'-7',right:'3',operator:'%',policy:'ordinary'}}
];
export const traceCases=[
 {id:'precedence',label:'mark(1) + mark(2) * mark(3)',result:'7:123',explanation:'Multiplication groups first; calls execute left to right.'},
 {id:'parentheses',label:'(mark(1) + mark(2)) * mark(3)',result:'9:123',explanation:'Grouping changes arithmetic, not call order.'},
 {id:'and',label:'false && touched()',result:'false:0',explanation:'Right operand is skipped.'},
 {id:'eager',label:'false & touched()',result:'false:1',explanation:'Right operand is evaluated despite false left operand.'},
 {id:'or',label:'true || touched()',result:'true:0',explanation:'Right operand is skipped.'},
 {id:'increment',label:'x=5; first=x++; second=++x',result:'5:7:7',explanation:'Postfix yields old value; prefix yields new value.'},
 {id:'compound',label:'values[index++] += 5; values={10,20}, index=0',result:'1:15:20',explanation:'Array index evaluated once; first element updated.'}
] as const;
export const numericInterviewItems=[
 {question:'Two int counts are added into a long variable. Why can the total be wrong, and how would you establish a safe intermediate?',hint:'Determine the operation type before assignment. Compare early widening and checked arithmetic.',criteria:'Explain promotion, intermediate range, final conversion, validation and arbitrary long operands.'},
 {question:'A wide external count is cast to int before a nonnegative check. Design the acceptance contract and boundary tests.',hint:'Inspect original value, checked conversion and domain range separately.',criteria:'Validate original input, choose exact conversion, test maximum, negative and overflow, distinguish concurrent correctness.'},
 {question:'Predict grouping and side effects for mark(1)+mark(2)*mark(3) and false && touched() versus false & touched().',hint:'Trace operands in evaluation order; grouping changes arithmetic but not left-to-right calls.',criteria:'Distinguish expression result, effects, conditional evaluation and compound-assignment single evaluation.'}
];
