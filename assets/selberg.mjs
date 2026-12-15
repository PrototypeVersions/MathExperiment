// Exact finite arithmetic; no external dependencies.
export function factor(n){
  if(!Number.isSafeInteger(n)||n<2||n>1000000)throw new RangeError('n must be an integer from 2 through 1,000,000');
  let rest=n;const f=[];
  for(let p=2;p*p<=rest;p+=p===2?1:2){
    if(rest%p===0){let e=0;while(rest%p===0){rest/=p;e++;}f.push([p,e]);}
  }
  if(rest>1)f.push([rest,1]);
  return f;
}
function gcd(a,b){while(b!==0n){const t=a%b;a=b;b=t;}return a;}
export function evaluateWeight(n){
  const factors=factor(n),ps=factors.map(([p])=>p),N=BigInt(n),terms=[];
  let numerator=1n,denominator=1n,value=0,correction=0;
  for(let mask=0;mask<(1<<ps.length);mask++){
    let d=1n,k=0;
    for(let i=0;i<ps.length;i++)if(mask&(1<<i)){d*=BigInt(ps[i]);k++;}
    const d2=d*d;
    if(d2>=N)continue;
    const mu=k%2?-1:1;
    if(mu===1){numerator*=N;denominator*=d2;}else{numerator*=d2;denominator*=N;}
    const g=gcd(numerator,denominator);numerator/=g;denominator/=g;
    const term=mu*Math.log(n/Number(d2));
    // Compensated summation improves the displayed approximation.
    const y=term-correction,t=value+y;correction=(t-value)-y;value=t;
    terms.push({d:Number(d),mu,ratio:n+'/'+d2.toString(),term});
  }
  terms.sort((a,b)=>a.d-b.d);
  const sign=numerator===denominator?0:numerator>denominator?1:-1;
  if(sign===0)value=0;
  return {n,factors,squarefree:factors.every(x=>x[1]===1),terms,numerator,denominator,sign,value};
}
export function toCSV(result){
  return 'd,mu,n_over_d_squared,log_contribution_approx\n'+result.terms.map(t=>[t.d,t.mu,t.ratio,t.term.toPrecision(16)].join(',')).join('\n')+'\n';
}
