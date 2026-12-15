import {evaluateWeight,toCSV} from './selberg.mjs';
const $=id=>document.getElementById(id);
const form=$('weight-form'),input=$('n-input'),tbody=$('terms');
let current=null;
function render(n){
  tbody.replaceChildren();current=null;$('exact-result').hidden=true;
  try{
    const x=evaluateWeight(n);current=x;
    $('weight-value').textContent='W('+n.toLocaleString('en-US')+') '+(x.sign===0?'= 0':'≈ '+x.value.toFixed(10));
    $('factorization').textContent='Factorization: '+x.factors.map(([p,e])=>e===1?String(p):p+'^'+e).join(' × ');
    $('sign').textContent='Exact sign: '+(x.sign===0?'zero':x.sign>0?'positive':'negative')+' · '+(x.squarefree?'squarefree':'not squarefree');
    const k=x.factors.length;
    $('weight-explanation').textContent=!x.squarefree?'Squarefree sign theorems do not apply to this input.':k===1?'Prime: W(n)=log n.':k===2?'Two distinct primes: W(n)=2 log of the smaller prime.':k%2?'Odd composite factor count: reflection forces W(n)=0.':k===4?'Four distinct prime factors: W(n) is nonpositive.':'Even factor count of six or more: both signs are possible.';
    $('exact-ratio').textContent=x.numerator.toString()+' / '+x.denominator.toString();
    $('exact-result').hidden=false;
    for(const t of x.terms){
      const row=document.createElement('tr');
      for(const v of [t.d,t.mu,t.ratio,t.term.toFixed(10)]){const cell=document.createElement('td');cell.textContent=v;row.append(cell);}
      tbody.append(row);
    }
  }catch(e){
    $('weight-value').textContent='Invalid input';$('factorization').textContent='';$('sign').textContent='';$('weight-explanation').textContent='Enter an integer between 2 and 1,000,000.';
    const row=document.createElement('tr'),cell=document.createElement('td');cell.colSpan=4;cell.textContent='No terms to display.';row.append(cell);tbody.append(row);
  }
}
form.addEventListener('submit',e=>{e.preventDefault();render(Number(input.value));});
document.querySelectorAll('[data-n]').forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.n;render(Number(input.value));}));
$('export-csv').addEventListener('click',()=>{
  if(!current)return;const a=document.createElement('a'),url=URL.createObjectURL(new Blob([toCSV(current)],{type:'text/csv;charset=utf-8'}));a.href=url;a.download='selberg-terms-'+current.n+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
render(Number(input.value));
