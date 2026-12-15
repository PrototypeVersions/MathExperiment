/* Progressive enhancement: filters and link sharing. All content remains readable without JS. */
(function(){
  document.querySelectorAll('[data-filter-controls]').forEach(controls=>{
    const root=controls.parentElement;
    const search=controls.querySelector('[data-filter-search]');
    const type=controls.querySelector('[data-filter-type]');
    const items=[...root.querySelectorAll('[data-filter-item]')];
    const count=root.querySelector('[data-filter-count]');
    const empty=root.querySelector('[data-filter-empty]');
    function update(){
      const words=(search?.value||'').trim().toLowerCase().split(/\s+/).filter(Boolean);
      let n=0;
      for(const item of items){
        const match=(!type?.value||item.dataset.type===type.value)&&words.every(w=>item.dataset.search.includes(w));
        item.hidden=!match;if(match)n++;
      }
      if(count)count.textContent=n+' of '+items.length+' results';
      if(empty)empty.hidden=n!==0;
    }
    search?.addEventListener('input',update);type?.addEventListener('change',update);update();
  });
  document.querySelectorAll('[data-copy]').forEach(button=>{
    button.addEventListener('click',async()=>{
      const status=button.parentElement.querySelector('[data-copy-status]');
      try{await navigator.clipboard.writeText(button.dataset.copy);if(status)status.textContent='Link copied.';}
      catch(e){if(status)status.textContent='Copy the address from your browser.';}
    });
  });
})();
