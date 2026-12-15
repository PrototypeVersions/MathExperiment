import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluateWeight,toCSV} from '../assets/selberg.mjs';
function mu(d){
  let r=d,s=1;for(let p=2;p*p<=r;p++){if(r%p===0){r/=p;s=-s;if(r%p===0)return 0;}}
  return r>1?-s:s;
}
function direct(n){
  let a=1n,b=1n;const N=BigInt(n);
  for(let d=1;d*d<n;d++)if(n%d===0){const m=mu(d),d2=BigInt(d*d);if(m===1){a*=N;b*=d2;}else if(m===-1){a*=d2;b*=N;}}
  return {a,b};
}
test('benchmark signs and numerical values',()=>{
 for(const [n,sign,approx] of [[101,1,4.6151205168],[77,1,3.8918202981],[105,0,0],[210,-1,-2.7725887222],[30030,1,6.11758082],[182490,-1,-0.10256972],[49,1,3.8918202981]]){
  const r=evaluateWeight(n);assert.equal(r.sign,sign,'n='+n);assert.ok(Math.abs(r.value-approx)<1e-8,'n='+n);
 }
});
test('independent divisor loop agrees exactly for every n from 2 to 10,000',()=>{
 for(let n=2;n<=10000;n++){
  const r=evaluateWeight(n),d=direct(n);
  assert.equal(r.numerator*d.b,r.denominator*d.a,'n='+n);
  if(r.squarefree){
    const k=r.factors.length;
    if(k>=3&&k%2===1)assert.equal(r.sign,0,'odd composite '+n);
    if(k===4)assert.ok(r.sign<=0,'four-factor '+n);
    if(k===1)assert.equal(r.numerator,BigInt(n)*r.denominator);
    if(k===2)assert.equal(r.numerator,BigInt(r.factors[0][0]**2)*r.denominator);
  }
 }
});
test('cutoffs, invalid input, and CSV',()=>{
 assert.throws(()=>evaluateWeight(1),RangeError);assert.throws(()=>evaluateWeight(1000001),RangeError);assert.throws(()=>evaluateWeight(2.5),RangeError);
 const r=evaluateWeight(1000000);assert.ok(r.terms.every(t=>t.d*t.d<r.n));
 assert.equal(toCSV(r).trim().split('\n').length,r.terms.length+1);
});
