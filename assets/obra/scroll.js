// Tracks the current chapter and its progress, and draws the git-branch progress line at the bottom: one commit per chapter, projects on their own branch.
window.SC=(function(){
const $=i=>document.getElementById(i);
const cards=[...document.querySelectorAll('.card')];
window.CH=cards.map(c=>({k:c.dataset.k,shape:c.dataset.shape}));
const st={i:0,lp:0,gp:0};
const sv=$('strip'),EN=document.documentElement.lang==='en';
const NM={inicio:EN?'hello':'hola',proyectos:EN?'projects':'proyectos',salamanca:'salamanca',trabajo:EN?'work':'trabajo',divr:'divr',bme:'api',next:EN?'next':'siguiente',crossfit:'crossfit',bolsa:EN?'stocks':'bolsa',viajar:EN?'travel':'viajar',juegos:EN?'games':'juegos',ct:EN?'contact':'contacto'};
const BR=new Set(['proyectos','divr','bme']);
function git(){if(!sv)return;const W=innerWidth,H=sv.clientHeight||110,n=cards.length,pad=Math.max(24,W*.04),y=H*.68,yb=H*.36,small=W<600,
  X=k=>pad+(W-2*pad)*k/(n-1),px=X(Math.min(n-1,st.i+st.lp)),A='#5fe39a',P='#c79bff',G='#2a302c';
  const ks=CH.map(c=>c.k),f=ks.findIndex(k=>BR.has(k)),l=ks.length-1-[...ks].reverse().findIndex(k=>BR.has(k));
  let h=`<line x1="${pad}" y1="${y}" x2="${W-pad}" y2="${y}" stroke="${G}" stroke-width="2"/><line x1="${pad}" y1="${y}" x2="${px}" y2="${y}" stroke="${A}" stroke-width="2"/>`;
  if(f>0){const a=X(f-1),b=X(f),c=X(l),d=X(l+1),on=st.i>=f;h+=`<path d="M${a} ${y} C${a+30} ${y},${b-30} ${yb},${b} ${yb} L${c} ${yb} C${c+30} ${yb},${d-30} ${y},${d} ${y}" fill="none" stroke="${on?P:G}" stroke-width="2"/>`;}
  ks.forEach((k,j)=>{const br=BR.has(k),cx=X(j),cy=br?yb:y,c=br?P:A,done=j<=st.i;h+=`<circle cx="${cx}" cy="${cy}" r="${j===st.i?7:4.5}" fill="${done?c:'#0d0f0e'}" stroke="${done?c:'#3a403c'}" stroke-width="2"/>`;
    if(j===st.i)h+=`<text class="cur" x="${cx}" y="${cy+24}" text-anchor="${j===0?'start':j===n-1?'end':'middle'}">${NM[k]||k}</text>`});
  h+=`<text x="${pad}" y="${y-14}">main</text>`;sv.setAttribute('viewBox',`0 0 ${W} ${H}`);sv.innerHTML=h}
// on phones the text sits pinned at the bottom, so switch chapters earlier (when the next card reaches 80% of the screen) to keep text and drawing from overlapping
function onS(){const mid=innerHeight*(innerWidth<760?.8:.5);let i=0;cards.forEach((c,j)=>{if(c.getBoundingClientRect().top<mid)i=j});
  const r=cards[i].getBoundingClientRect();st.lp=Math.max(0,Math.min(1,(mid-r.top)/r.height));
  const hg=document.documentElement.scrollHeight-innerHeight;st.gp=Math.max(0,Math.min(1,scrollY/(hg||1)));
  if(i!==st.i){st.i=i;window.onChapter&&onChapter(i)}cards.forEach((c,j)=>c.classList.toggle('on',j===i));
  git();const pg=$('pg');if(pg)pg.textContent=String(i+1).padStart(2,'0')+' / '+cards.length}
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);
setTimeout(()=>{onS();window.onChapter&&onChapter(st.i)},0);
document.fonts&&document.fonts.ready.then(()=>{SH.clear();window.onChapter&&onChapter(st.i)});
return st})();
