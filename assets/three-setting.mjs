// Numerical evaluation of Paper V, Section 6. Natural logarithms; not interval-certified arithmetic.
export function construction(h) {
  if(!Number.isFinite(h)||h<=0||h>=0.5)throw new RangeError("Require 0 < h < 1/2");
  const D=-0.5*Math.log1p(-h*h), G=Math.log1p(4*h), p=h**4/Math.PI;
  const targetKL=h**4/(1-h**4);
  const entropy=-p*Math.log(p)-(1-p)*Math.log1p(-p);
  const gain=0.5*Math.log1p((h*h-15*h**4)/(1+4*h)**2);
  const active=G+gain;
  const words=[];
  for(const first of [-2,0,1])for(const second of [-2,0,1]){
    const pilot=first===1||second===1;
    const loss=-0.5*Math.log1p(-((h*(first+second)/(1+4*h))**2));
    const surplus=(pilot?D:0)-loss;
    words.push({first,second,pilot,loss,surplus});
  }
  const fixedSurplus=Math.max(...words.map(w=>w.surplus));
  const lowerRaw=D-targetKL+gain-p*active-entropy-fixedSurplus;
  // Optimal adaptive information is at least optimal fixed information.
  return {h,D,G,words,p,targetKL,fixedSurplus,lowerRaw,lower:Math.max(0,lowerRaw),ratio:Math.max(0,lowerRaw)/D,upper:2};
}
