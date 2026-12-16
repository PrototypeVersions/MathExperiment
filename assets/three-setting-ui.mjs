import {construction} from './three-setting.mjs';
const by=id=>document.getElementById(id),select=by('sharp-h');
const f=n=>Math.abs(n)<1e-12?'0':n.toFixed(5);
function draw(){
 const r=construction(Number(select.value));
 by('sharp-ratio').textContent=r.ratio.toFixed(5)+' / 2';
 by('sharp-values').textContent='D = '+r.D.toExponential(6)+' nats; lower bound on Δ = '+r.lower.toExponential(6)+' nats.';
 by('sharp-words').innerHTML=r.words.map(w=>'<tr><td>('+w.first+', '+w.second+')</td><td>'+(w.pilot?'Yes':'No')+'</td><td>'+f(w.loss/r.D)+'</td><td>'+f(w.surplus/r.D)+'</td></tr>').join('');
 const svg=by('sharp-plot'), x=20+400*r.ratio/2;
 svg.setAttribute('aria-label','Lower ratio '+r.ratio.toFixed(5)+', universal upper ratio 2');
 svg.innerHTML='<rect x="20" y="33" width="400" height="22" rx="3" fill="#e1e1e1"/><rect x="20" y="33" width="'+Math.max(0,x-20)+'" height="22" rx="3" fill="#333"/><line x1="420" x2="420" y1="24" y2="64" stroke="#111" stroke-width="2"/><text x="20" y="85" font-size="12">0</text><text x="220" y="85" text-anchor="middle" font-size="12">1</text><text x="420" y="85" text-anchor="end" font-size="12">2</text><text x="20" y="16" font-size="12">Lower bound / D</text><text x="420" y="103" text-anchor="end" font-size="11">Universal upper bound</text>';
}
select.addEventListener('change',draw);draw();
