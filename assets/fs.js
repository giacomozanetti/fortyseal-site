/* FortySeal — comportamenti condivisi */
(function(){
  /* menu mobile */
  const hbg=document.querySelector('.hbg'), menu=document.getElementById('mobMenu');
  function setMenu(open){
    if(!hbg||!menu) return;
    if(open){const nav=document.querySelector('.nav'); if(nav) menu.style.top=Math.max(0,nav.getBoundingClientRect().bottom)+'px';}
    menu.classList.toggle('open',open); hbg.classList.toggle('open',open);
    hbg.setAttribute('aria-expanded',String(open));
    document.body.style.overflow=open?'hidden':'';
  }
  if(hbg) hbg.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
  if(menu) menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

  /* comparsa allo scroll */
  const els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches){
    const io=new IntersectionObserver(en=>en.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.08});
    els.forEach(el=>io.observe(el));
  } else els.forEach(el=>el.classList.add('vis'));

  /* schede (tab) */
  document.querySelectorAll('[data-tabs]').forEach(root=>{
    const tabs=root.querySelectorAll('[role="tab"]'), panels=root.querySelectorAll('[role="tabpanel"]');
    function show(i){
      tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1});
      panels.forEach((p,j)=>p.hidden=i!==j);
    }
    tabs.forEach((t,i)=>{
      t.addEventListener('click',()=>show(i));
      t.addEventListener('keydown',e=>{
        const n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
        if(n){e.preventDefault();const k=(i+n+tabs.length)%tabs.length;show(k);tabs[k].focus()}
      });
    });
  });

  /* ancore con offset per la nav fissa */
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    const id=a.getAttribute('href'); if(id.length<2) return;
    const t=document.querySelector(id); if(!t) return;
    e.preventDefault();
    const nav=document.querySelector('.nav'); const off=(nav?nav.offsetHeight:0)+16;
    scrollTo({top:t.getBoundingClientRect().top+scrollY-off,behavior:'smooth'});
  }));
})();
