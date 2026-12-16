import test from 'node:test';import assert from 'node:assert/strict';import {construction} from '../assets/three-setting.mjs';
test('nine words, balanced optimum, pilot loss and limiting ratio',()=>{
 for(const h of [.1,.03,.01,.003,.001,.0001]){
  const r=construction(h);
  assert.equal(r.words.length,9);assert.equal(r.words.filter(w=>w.pilot).length,5);
  assert.ok(r.words.some(w=>w.first===0&&w.second===0&&w.loss===0));
  assert.ok(r.words.filter(w=>w.pilot).every(w=>w.loss>=h*h/(2*(1+4*h)**2)-1e-15));
  assert.ok(r.ratio>=0&&r.ratio<=2);
 }
 assert.ok(construction(.0001).ratio>1.998);
});
test('reject out-of-domain perturbation',()=>{for(const h of [0,-1,.5,Infinity,NaN])assert.throws(()=>construction(h),RangeError)});
