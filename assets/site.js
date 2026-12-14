(()=>{
  const $=(s,r=document)=>r.querySelector(s);
  const burger=$('.burger'),nav=$('.nav');
  burger.onclick=()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open'));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){burger.click();burger.focus()}});
  const cur=$('.sub [aria-current]');if(cur)cur.parentElement.scrollLeft=cur.offsetLeft-24;

  // Musique : reprend à l'endroit où elle en était d'une page à l'autre
  const a=$('#musique'),b=$('.play'),t=$('.player time'),store=sessionStorage;
  const fmt=s=>String(s/60|0).padStart(2,'0')+':'+String(s%60|0).padStart(2,'0');
  const at=+store.getItem('t')||0;
  const sync=()=>{b.setAttribute('aria-pressed',!a.paused)};
  const start=()=>{if(!a.currentTime&&at)a.currentTime=at;return a.play()};
  a.onplay=a.onpause=sync;
  a.ontimeupdate=()=>{t.textContent=fmt(a.currentTime);if(a.currentTime)store.setItem('t',a.currentTime)};
  b.onclick=()=>{if(a.paused){store.setItem('on',1);start()}else{store.removeItem('on');a.pause()}};
  if(at)t.textContent=fmt(at);
  if(store.getItem('on'))start().catch(()=>{});

  const v=$('.kickoff video');
  if(v&&matchMedia('(prefers-reduced-motion:reduce)').matches){v.removeAttribute('autoplay');v.pause()}

  // Visionneuse
  const d=$('dialog'),im=$('img',d);
  document.addEventListener('click',e=>{const l=e.target.closest('figure a');if(!l)return;e.preventDefault();im.src=l.href;im.alt=$('img',l).alt;d.showModal()});
  d.onclick=()=>d.close();
})();
