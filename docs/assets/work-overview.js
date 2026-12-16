  (()=>{
    'use strict';
    const input=document.getElementById('search');
    const count=document.getElementById('search-count');
    const items=[...document.querySelectorAll('[data-search]')];
    const normalize=value=>value.toLocaleLowerCase('ko-KR').replace(/캘린더/g,'calendar').replace(/\s+/g,'');
    function filter(){
      const query=normalize(input.value);
      let shown=0;
      for(const item of items){const hit=!query||normalize(item.dataset.search).includes(query);item.hidden=!hit;if(hit)shown++;}
      for(const box of document.querySelectorAll('[data-box], .section')){
        const any=[...box.querySelectorAll('[data-search]')].some(item=>!item.hidden);
        box.hidden=Boolean(query)&&!any;
        if(query&&any&&box.tagName==='DETAILS')box.open=true;
      }
      for(const heading of document.querySelectorAll('.subhead')){
        let next=heading.nextElementSibling;
        while(next?.hidden && next.classList.contains('item'))next=next.nextElementSibling;
        heading.hidden=Boolean(query) && !next?.classList.contains('item');
      }
      count.textContent=query?`${shown}개 찾음`:'';
    }
    function showTarget(){
      const anchor=document.getElementById(location.hash.slice(1));
      const target=anchor?.dataset?.previous !== undefined ? anchor.closest('article.item') : anchor;
      if(!target)return;
      if(input.value){input.value='';filter();}
      const group=target.closest('details');
      if(group)group.open=true;
      const details=target.querySelector(':scope > details.raw');
      if(details)details.open=true;
      target.scrollIntoView();
    }
    input.addEventListener('input',filter);
    window.addEventListener('hashchange',showTarget);
    showTarget();
  })();
