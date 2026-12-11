// Builds each chapter brick by brick on a canvas as you scroll. Bricks the pointer hits break loose, fall and fly back into place.
{
const cv=document.getElementById('cv'),x=cv.getContext('2d');let W,H,D=devicePixelRatio,box,G=30;
const COL={inicio:'#eef0ec',salamanca:'#d9a55b',trabajo:'#9cc2ff',proyectos:'#eef0ec',divr:'#5fe39a',bme:'#5fe39a',next:'#7f8781',crossfit:'#ff7a6b',bolsa:'#5fe39a',viajar:'#9cc2ff',juegos:'#c79bff',ct:'#eef0ec'};
function size(){W=cv.width=innerWidth*D;H=cv.height=innerHeight*D;const mob=innerWidth<760,s=Math.min(innerWidth*(mob?.8:.42),innerHeight*(mob?.42:.62));box={s,cx:mob?innerWidth/2:innerWidth*.7,cy:mob?innerHeight*.3:innerHeight*.46}}
addEventListener('resize',size);size();
// Divr chapter: once laptop + phone are built, the real screenshots fade in on their screens and scroll through the app as you scroll the page.
// Screens in the 200 box: laptop x9..131 y45..123, phone x152..192 y81..181. The label names the part of the app on screen.
const SCR=[[document.getElementById('scrW'),9,45,122,78,3],[document.getElementById('scrM'),152,81,40,100,4]],scrL=document.getElementById('scrL');
const EN=document.documentElement.lang==='en',PARTS=EN?['▸ portfolio and dividends','▸ upcoming payouts','▸ dividend income by month','▸ who pays you · holdings']:['▸ cartera y dividendos','▸ próximos cobros','▸ ingresos por dividendos','▸ quién te paga · posiciones'];
// API chapter: inside the brick terminal (x14..186, y48..172) a request is typed and its JSON answer appears; as you scroll it moves through one company per market.
const API=document.getElementById('api'),MK=[['IBE','BME','ES','EUR'],['ALV','XETRA','DE','EUR'],['LGEN','LSE','GB','GBP'],['JNJ','NYSE','US','USD'],['0005','HKEX','HK','HKD']];
function apiTxt(m){return ['<b>$</b> curl api.divr.es/v1/companies/'+m[0],'{','  <i>"ticker"</i>: <u>"'+m[0]+'"</u>,','  <i>"market"</i>: <u>"'+m[1]+'"</u>,','  <i>"country"</i>: <u>"'+m[2]+'"</u>,','  <i>"currency"</i>: <u>"'+m[3]+'"</u>,','  <i>"fundamentals"</i>: {','    <i>"income"</i>:  [ … ],','    <i>"balance"</i>: [ … ]','  },','  <i>"dividends"</i>: [ … ]','}']}
let curK='',fullAt=0,apiLast='';
let cells=[],bricks=[],col='#eef0ec',m={x:-1e4,y:-1e4,px:-1e4,py:-1e4};
addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY});
// a tap or click knocks out the bricks around it (on phones there is no hover)
let hit=null;addEventListener('pointerdown',e=>{hit={x:e.clientX,y:e.clientY}});
// shapes that animate within their chapter: the pose follows the scroll and the same bricks fly to the new pose
const POSES={lift:['lift0','lift1','lift2','lift3']};let curShape='',pose='';
function retarget(name){const nc=SH.grid(name,G).sort((a,b)=>b[1]-a[1]||a[0]-b[0]),live=bricks.filter(b=>!b.fall);
  live.forEach((b,idx)=>{if(idx<nc.length){b.i=nc[idx][0];b.j=nc[idx][1];b.own=nc[idx][2];b.k=0}else{b.fall=true;b.vy=-1-Math.random()*2;b.vx=(Math.random()-.5)*3;b.vr=(Math.random()-.5)*.3;b.r=0;b.a=.8}});
  for(let idx=live.length;idx<nc.length;idx++){const q=nc[idx];bricks.push({i:q[0],j:q[1],own:q[2],k:0,x:0,y:-60,vx:0,vy:0,on:false,c:.75+Math.random()*.25,fall:false})}}
window.onChapter=i=>{const c=CH[i];curK=c.k;col=COL[c.k];curShape=c.shape;const shp=POSES[c.shape]?(pose=POSES[c.shape][0]):c.shape;G=SH.RES[shp]||30;
  // old bricks fall
  bricks=bricks.filter(b=>b.fall||b.on);bricks.forEach(b=>{if(b.fall)return;b.fall=true;b.vy=-2-Math.random()*3;b.vx=(Math.random()-.5)*4;b.vr=(Math.random()-.5)*.3;b.r=b.r||0;b.a=.8});
  cells=SH.grid(shp,G).sort((a,b)=>b[1]-a[1]||a[0]-b[0]);
  bricks=bricks.filter(b=>b.y<innerHeight+40).concat(cells.map((q,j)=>({i:q[0],j:q[1],own:q[2],k:j/cells.length,x:0,y:-60-Math.random()*200,vx:0,vy:0,on:false,c:.75+Math.random()*.25,fall:false})))};
(function f(){x.clearRect(0,0,W,H);const cs=box.s/G,lp=SC.lp,built=SC.i===0?1:Math.min(1,.3+lp*3.5),now=performance.now(),mv=Math.hypot(m.x-m.px,m.y-m.py);let n=0;
  if(POSES[curShape]&&built>=1){const ps=POSES[curShape],nx=ps[Math.min(ps.length-1,Math.max(0,((lp-.25)/.55*ps.length)|0))];if(nx!==pose){pose=nx;retarget(nx)}}
  for(const b of bricks){
    if(b.fall){b.vy+=.5;b.x+=b.vx;b.y+=b.vy;b.r+=b.vr||0;x.save();x.globalAlpha=b.a||.35;x.fillStyle=b.col||col;x.translate((b.x+cs/2)*D,(b.y+cs/2)*D);x.rotate(b.r);x.fillRect((1-cs/2)*D,(1-cs/2)*D,(cs-2)*D,(cs*.62)*D);x.restore();continue}
    const hx=box.cx-box.s/2+b.i*cs,hy=box.cy-box.s/2+b.j*cs;
    // scrolling back up un-builds the drawing: bricks that were laid drop off with gravity instead of vanishing
    if(b.k>built){if(b.on)bricks.push({fall:true,x:b.x,y:b.y,vx:(Math.random()-.5)*3,vy:-1-Math.random()*2.5,r:b.r||0,vr:(Math.random()-.5)*.3,a:.85,col:b.col});b.on=false;b.lo=0;b.r=0;b.x=hx;b.y=hy-160;continue}
    if(!b.on){b.on=true;b.x=hx;b.y=hy-160;b.vy=0}
    n++;b.col=b.own||col;const dx=hx+cs/2-m.x,dy=hy+cs/2-m.y,dd=Math.hypot(dx,dy);
    // break loose when the pointer sweeps through, fall for a moment, then get laid back in place
    if(!b.lo&&hit){const hx2=hx+cs/2-hit.x,hy2=hy+cs/2-hit.y,hd=Math.hypot(hx2,hy2);if(hd<70){b.lo=now+hd*2;b.x=hx;b.y=hy;const k=3+Math.random()*4;b.vx=hx2/(hd||1)*k;b.vy=hy2/(hd||1)*k-4-Math.random()*3;b.vr=(Math.random()-.5)*.5;b.r=0}}
    if(!b.lo&&dd<40&&mv>2){b.lo=now;const k=2+Math.random()*3;b.vx=dx/(dd||1)*k+(m.x-m.px)*.15;b.vy=-3-Math.random()*4;b.vr=(Math.random()-.5)*.4;b.r=0}
    if(b.lo){const age=now-b.lo;if(age<1300){b.vy+=.45;b.x+=b.vx;b.y+=b.vy;b.r+=b.vr}else{const e=1-Math.pow(1-Math.min(1,(age-1300)/700),3);b.x+=(hx-b.x)*e*.35;b.y+=(hy-b.y)*e*.35;b.r*=.8;if(age>2000&&Math.hypot(b.x-hx,b.y-hy)<.5){b.lo=0;b.r=0;b.x=hx;b.y=hy;b.vx=b.vy=0}}
      x.save();x.globalAlpha=b.c*.9;x.fillStyle=b.col;x.translate((b.x+cs/2)*D,(b.y+cs/2)*D);x.rotate(b.r);x.fillRect((1-cs/2)*D,(1-cs/2)*D,(cs-2)*D,(cs*.62)*D);x.fillRect((1-cs/2)*D,(cs*.12+1)*D,(cs-2)*D,(cs*.3)*D);x.restore();continue}
    b.vx+=(hx-b.x)*.08;b.vy+=(hy-b.y)*.08;b.vx*=.78;b.vy*=.78;b.x+=b.vx;b.y+=b.vy;
    x.globalAlpha=b.c;x.fillStyle=b.col;x.fillRect(b.x*D+1,b.y*D+1,(cs-2)*D,(cs*.62)*D);x.fillRect(b.x*D+1,(b.y+cs*.62+1)*D,(cs-2)*D,(cs*.3)*D);x.globalAlpha=1}
  bricks=bricks.filter(b=>!b.fall||b.y<innerHeight+60);{if(built<1)fullAt=0;else if(!fullAt)fullAt=now;const on=curK==='divr'&&fullAt&&now-fullAt>450,k=box.s/200,ox=box.cx-box.s/2,oy=box.cy-box.s/2,pr=Math.max(0,Math.min(1,(lp-.22)/.6));
    for(const [el,sx,sy,sw,sh,rr] of SCR){if(!el)continue;el.classList.toggle('on',!!on);const st=el.style;st.left=(ox+sx*k)+'px';st.top=(oy+sy*k)+'px';st.width=sw*k+'px';st.height=sh*k+'px';st.borderRadius=rr*k+'px';
      const im=el.firstChild;if(im&&im.naturalHeight){const h=im.naturalHeight*sw*k/im.naturalWidth;im.style.transform='translateY('+(-pr*Math.max(0,h-sh*k)).toFixed(1)+'px)'}}
    if(API){const onA=curK==='bme'&&fullAt&&now-fullAt>300;API.classList.toggle('on',!!onA);if(onA){const fs=6.4*k,st=API.style;st.left=(ox+15*k)+'px';st.top=(oy+48*k)+'px';st.width=170*k+'px';st.height=124*k+'px';st.fontSize=fs+'px';
      const q=Math.max(0,Math.min(.999,(lp-.2)/.7))*MK.length,m=MK[q|0],lines=apiTxt(m),f=Math.min(1,(q%1)*2.2),n=Math.max(1,Math.ceil(f*lines.length)),h=lines.slice(0,n).join('\n');if(h!==apiLast){apiLast=h;API.innerHTML=h}}}
    if(scrL){scrL.classList.toggle('on',!!on);scrL.textContent=PARTS[Math.min(3,(pr*4)|0)];scrL.style.left=(ox+9*k)+'px';scrL.style.top=(oy+152*k)+'px'}}
  hit=null;m.px=m.x;m.py=m.y;requestAnimationFrame(f)})();
}
