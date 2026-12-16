export function budget(g,q){const x=2*g/q;return x<1e-4?q/2*x*x*(.5-x/6+x*x/24-x*x*x/120):g+q/2*Math.expm1(-x)}
export function envelope(d,q){if(!Number.isFinite(d)||d<0||!Number.isInteger(q)||q<1)throw new RangeError("Invalid divergence or rank");if(d===0)return 0;let lo=0,hi=d+q/2;for(let i=0;i<100;i++){let m=(lo+hi)/2;if(budget(m,q)<d)lo=m;else hi=m}return(lo+hi)/2}
