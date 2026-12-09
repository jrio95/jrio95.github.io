// Tracks the current chapter and its progress, and reveals the Salamanca line at the bottom as you scroll.
window.SC=(function(){
const $=i=>document.getElementById(i);
const cards=[...document.querySelectorAll('.card')];
window.CH=cards.map(c=>({k:c.dataset.k,shape:c.dataset.shape}));
const st={i:0,lp:0,gp:0};
const sv=$('strip');if(sv){const d=SKY.path(SKY.exact());sv.innerHTML=`<defs><clipPath id="rv"><rect id="rvr" x="0" y="0" width="0" height="240"/></clipPath></defs><path class="sa" d="${d} L1000 240 L0 240 Z"/><path class="sl" clip-path="url(#rv)" d="${d}"/>`}
const sl=$('rvr');
function onS(){const mid=innerHeight*.5;let i=0;cards.forEach((c,j)=>{if(c.getBoundingClientRect().top<mid)i=j});
  const r=cards[i].getBoundingClientRect();st.lp=Math.max(0,Math.min(1,(mid-r.top)/r.height));
  const hg=document.documentElement.scrollHeight-innerHeight;st.gp=Math.max(0,Math.min(1,scrollY/(hg||1)));
  if(i!==st.i){st.i=i;window.onChapter&&onChapter(i)}cards.forEach((c,j)=>c.classList.toggle('on',j===i));
  if(sl)sl.setAttribute('width',1000*Math.min(1,.02+st.gp*.98));const pg=$('pg');if(pg)pg.textContent=String(i+1).padStart(2,'0')+' / '+cards.length}
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);
setTimeout(()=>{onS();window.onChapter&&onChapter(st.i)},0);
document.fonts&&document.fonts.ready.then(()=>{SH.clear();window.onChapter&&onChapter(st.i)});
return st})();
