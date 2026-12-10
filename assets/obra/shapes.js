// Shapes in a 200x200 box. Parts: {d, fill?, sw?, c?} or {text,font,x,y,c?}. c = brick colour (default: chapter colour).
window.SH=(function(){
const city=SKY.exact().filter(p=>p[0]>=230&&p[0]<=770).map(p=>[(p[0]-230)*.37,90+(p[1]-20)*.37]);
const skyD='M'+city.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+' L200 170 L0 170 Z';
const R='#ff6b5e',Y='#ffc857',G='#5fe39a',B='#7fb2ff',P='#c79bff',W='#eef0ec',D='#3a403c';
const S={
 name:[{text:'J. Río',font:'600 70px Newsreader, Georgia, serif',x:100,y:112},{d:'M20 140 h160',sw:6,c:'#d9a55b'}],
 // Salamanca: skyline, Puente Romano with the river below, and a botón charro hanging in the sky like a sun
 sky:[{d:skyD,fill:true},{d:'M0 184 h200',sw:5},{d:'M-2 196 a10 10 0 0 1 20 0 M26 196 a10 10 0 0 1 20 0 M54 196 a10 10 0 0 1 20 0 M82 196 a10 10 0 0 1 20 0 M110 196 a10 10 0 0 1 20 0 M138 196 a10 10 0 0 1 20 0 M166 196 a10 10 0 0 1 20 0 M194 196 a10 10 0 0 1 20 0',sw:4},{d:'M0 198 h200',sw:3,c:'#7fb2ff'},
   {d:'M152 44 a10 10 0 1 0 .01 0',fill:true,c:'#e6ebf0'},{d:'M152 27 a17 17 0 1 0 .01 0',sw:4,c:'#b9c3cc'},{d:'M183.0 51.2 a4 4 0 1 0 .01 0 M175.8 63.8 a4 4 0 1 0 .01 0 M163.2 71.0 a4 4 0 1 0 .01 0 M148.8 71.0 a4 4 0 1 0 .01 0 M136.2 63.8 a4 4 0 1 0 .01 0 M129.0 51.2 a4 4 0 1 0 .01 0 M129.0 36.8 a4 4 0 1 0 .01 0 M136.2 24.2 a4 4 0 1 0 .01 0 M148.8 17.0 a4 4 0 1 0 .01 0 M163.2 17.0 a4 4 0 1 0 .01 0 M175.8 24.2 a4 4 0 1 0 .01 0 M183.0 36.8 a4 4 0 1 0 .01 0',fill:true,c:'#e6ebf0'}],
 // editor window: title bar with traffic lights, indented coloured code lines, cursor
 code:[{d:'M14 26 h172 v148 h-172 Z',sw:5,c:D},{d:'M14 26 h172 v24 h-172 Z',fill:true,c:D},
   {d:'M30 38 a5 5 0 1 0 .01 0',fill:true,c:R},{d:'M46 38 a5 5 0 1 0 .01 0',fill:true,c:Y},{d:'M62 38 a5 5 0 1 0 .01 0',fill:true,c:G},
   {d:'M30 72 h40',sw:8,c:P},{d:'M78 72 h50',sw:8,c:B},
   {d:'M50 94 h30',sw:8,c:P},{d:'M88 94 h66',sw:8,c:Y},
   {d:'M50 116 h56',sw:8,c:B},{d:'M114 116 h24',sw:8,c:W},
   {d:'M70 138 h46',sw:8,c:G},
   {d:'M30 158 h12',sw:8,c:P},{d:'M52 150 v18',sw:5,c:W}],
 phone:[{d:'M64 14 h72 a14 14 0 0 1 14 14 v144 a14 14 0 0 1 -14 14 h-72 a14 14 0 0 1 -14 -14 v-144 a14 14 0 0 1 14 -14 Z',sw:7,c:W},{d:'M88 26 h24',sw:5,c:W},
   {d:'M68 52 h30',sw:7,c:W},{d:'M68 68 h50',sw:5,c:'#7f8781'},{d:'M66 140 L82 120 L96 128 L112 98 L134 88',sw:7,c:G},{d:'M68 162 h18 M92 162 h18 M116 162 h16',sw:6,c:'#7f8781'}],
 globe:[{d:'M100 22 a78 78 0 1 0 0.01 0',sw:6,c:B},{d:'M100 22 c-46 30 -46 126 0 156 c46 -30 46 -126 0 -156',sw:5,c:B},{d:'M22 100 h156 M36 60 h128 M36 140 h128',sw:5,c:B},
   {d:'M52 72 a9 9 0 1 0 .01 0 M96 52 a9 9 0 1 0 .01 0 M110 66 a9 9 0 1 0 .01 0 M86 80 a9 9 0 1 0 .01 0 M156 98 a9 9 0 1 0 .01 0',fill:true,c:G}],
 dots:[{d:'M44 100 a14 14 0 1 0 0.01 0 M100 100 a14 14 0 1 0 0.01 0 M156 100 a14 14 0 1 0 0.01 0',fill:true}],
 barbell:[{d:'M30 94 h140 v12 h-140 Z',fill:true,c:'#b9c0ba'},{d:'M24 50 h20 v100 h-20 Z M156 50 h20 v100 h-20 Z',fill:true,c:R},{d:'M8 66 h14 v68 h-14 Z M178 66 h14 v68 h-14 Z',fill:true,c:B}],
 plane:[{d:'M18 108 L150 96 Q 186 94 186 100 Q 186 106 150 104 L18 92 Z M92 98 L62 40 L80 40 L124 98 Z M92 102 L62 160 L80 160 L124 102 Z M26 100 L14 74 L28 74 L44 100 Z',fill:true,c:W}],
 pad:[{d:'M58 58 h84 a42 42 0 0 1 0 84 h-84 a42 42 0 0 1 0 -84 Z',fill:true,c:D},{d:'M62 86 v28 M48 100 h28',sw:9,c:W},
   {d:'M134 88 a7 7 0 1 0 .01 0',fill:true,c:G},{d:'M150 102 a7 7 0 1 0 .01 0',fill:true,c:R},{d:'M118 102 a7 7 0 1 0 .01 0',fill:true,c:B},{d:'M134 116 a7 7 0 1 0 .01 0',fill:true,c:Y}],
 candles:[{d:'M30 120 h16 v40 h-16Z M90 100 h16 v30 h-16Z',fill:true,c:R},{d:'M60 90 h16 v50 h-16Z M120 60 h16 v56 h-16Z M150 40 h16 v50 h-16Z',fill:true,c:G},{d:'M38 110 v58 M98 90 v50',sw:3,c:R},{d:'M68 78 v72 M128 48 v76 M158 28 v70',sw:3,c:G}],
 mail:[{d:'M28 50 h144 v100 h-144 Z',sw:7},{d:'M30 54 L100 108 L170 54',sw:7}]
};
// grid resolution per shape (more bricks = more detail)
const RES={name:56,sky:60,code:40,phone:36,globe:40,dots:24,barbell:34,plane:40,pad:40,candles:34,mail:32};
const cache={};
function raster(name,Rz=200){const k=name+Rz;if(cache[k])return cache[k];const c=document.createElement('canvas');c.width=c.height=Rz;const x=c.getContext('2d');x.scale(Rz/200,Rz/200);
  x.lineCap=x.lineJoin='round';
  for(const p of S[name]){x.fillStyle=x.strokeStyle=p.c||'#fff';if(p.text){x.font=p.font;x.textAlign='center';x.fillText(p.text,p.x,p.y)}else{const q=new Path2D(p.d);if(p.fill)x.fill(q);else{x.lineWidth=p.sw||6;x.stroke(q)}}}
  return cache[k]=x.getImageData(0,0,Rz,Rz).data}
function sample(name,n){const d=raster(name),on=[];for(let y=0;y<200;y++)for(let x=0;x<200;x++)if(d[(y*200+x)*4+3]>128)on.push([x,y]);
  const o=[];for(let i=0;i<n;i++){const p=on[(Math.random()*on.length)|0]||[100,100];o.push([p[0]+Math.random(),p[1]+Math.random()])}return o}
// returns [i,j,colour|null] for each filled cell; colour = most common part colour in the cell (null = white/default)
function grid(name,cols){cols=cols||RES[name]||30;const d=raster(name),c=200/cols,o=[];for(let j=0;j<cols;j++)for(let i=0;i<cols;i++){let hit=0,t=0;const cnt={};
  for(let y=j*c;y<(j+1)*c;y+=1)for(let x=i*c;x<(i+1)*c;x+=1){t++;const q=((y|0)*200+(x|0))*4;if(d[q+3]>128){hit++;const h='#'+[d[q],d[q+1],d[q+2]].map(v=>v.toString(16).padStart(2,'0')).join('');cnt[h]=(cnt[h]||0)+1}}
  if(hit/t>.3){let best=null,bn=0;for(const h in cnt)if(cnt[h]>bn){bn=cnt[h];best=h}o.push([i,j,best==='#ffffff'?null:best])}}return o}
return {S,RES,sample,grid,raster,clear:()=>{for(const k in cache)delete cache[k]},names:Object.keys(S)}})();
