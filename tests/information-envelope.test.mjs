import test from 'node:test';import assert from 'node:assert/strict';import {budget,envelope} from '../assets/information-envelope.mjs';
test('roots and bounds',()=>{for(const q of [1,2,4,8,32,100])for(const d of [0,1e-12,1e-6,.01,.5,1,5,100]){const g=envelope(d,q);assert.ok(Math.abs(budget(g,q)-d)<=1e-10*Math.max(d,1e-6));assert.ok(g>=d-1e-12&&g<=d+q/2+1e-12)}});
