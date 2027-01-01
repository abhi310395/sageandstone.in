/* Opens and closes the Services list and the phone menu on every page. */
(()=>{
  const bar=document.querySelector('.ssn');if(!bar)return;
  const item=bar.querySelector('.ssn-item'),svc=item.querySelector('button'),menu=bar.querySelector('.ssn-menu');
  const wide=matchMedia('(min-width:901px)'),mouse=matchMedia('(hover:hover) and (pointer:fine)');
  const setSvc=on=>{item.classList.toggle('open',on);svc.setAttribute('aria-expanded',on)};
  const setMenu=on=>{bar.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'Close':'Menu'};
  let t,byHover=0;
  svc.addEventListener('click',e=>{if(e.detail&&byHover&&Date.now()-byHover<500)return;setSvc(!item.classList.contains('open'))});
  menu.addEventListener('click',()=>{setMenu(!bar.classList.contains('open'));setSvc(false)});
  item.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse'||!wide.matches||!mouse.matches)return;clearTimeout(t);if(!item.classList.contains('open')){byHover=Date.now();setSvc(true)}});
  item.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse'||!wide.matches)return;t=setTimeout(()=>setSvc(false),220)});
  const closeAll=()=>{setSvc(false);setMenu(false)};
  document.addEventListener('click',e=>{if(!bar.contains(e.target)||e.target.closest('.ssn a'))closeAll()});
  document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const back=bar.classList.contains('open')?menu:item.classList.contains('open')?svc:null;closeAll();if(back)back.focus()});
  bar.addEventListener('focusout',e=>{if(wide.matches&&e.relatedTarget&&!item.contains(e.relatedTarget))setSvc(false)});
  wide.addEventListener('change',closeAll);
})();
