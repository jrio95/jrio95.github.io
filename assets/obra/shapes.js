// Shapes in a 200x200 box. Parts: {d, fill?, sw?, c?} or {text,font,x,y,c?}. c = brick colour (default: chapter colour).
window.SH=(function(){
const city=SKY.exact().filter(p=>p[0]>=230&&p[0]<=770).map(p=>[(p[0]-230)*.37,90+(p[1]-20)*.37]);
const skyD='M'+city.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+' L200 170 L0 170 Z';
const R='#ff6b5e',Y='#ffc857',G='#5fe39a',B='#7fb2ff',P='#c79bff',W='#eef0ec',D='#3a403c';
const S={
 name:[{text:'J. Río',font:'600 70px Newsreader, Georgia, serif',x:100,y:112},{d:'M20 140 h160',sw:6,c:'#d9a55b'}],
 // Salamanca: skyline, Puente Romano with the river below, and a big botón charro (silver filigree button) in the sky
 sky:[{d:skyD,fill:true},{d:'M0 184 h200',sw:5},{d:'M-2 196 a10 10 0 0 1 20 0 M26 196 a10 10 0 0 1 20 0 M54 196 a10 10 0 0 1 20 0 M82 196 a10 10 0 0 1 20 0 M110 196 a10 10 0 0 1 20 0 M138 196 a10 10 0 0 1 20 0 M166 196 a10 10 0 0 1 20 0 M194 196 a10 10 0 0 1 20 0',sw:4},{d:'M0 198 h200',sw:3,c:'#7fb2ff'},
   {d:'M100.0 16.0 a36 36 0 1 0 .01 0 M100.0 4.0 a10 10 0 1 0 .01 0 M122.3 11.3 a10 10 0 1 0 .01 0 M136.1 30.3 a10 10 0 1 0 .01 0 M136.1 53.7 a10 10 0 1 0 .01 0 M122.3 72.7 a10 10 0 1 0 .01 0 M100.0 80.0 a10 10 0 1 0 .01 0 M77.7 72.7 a10 10 0 1 0 .01 0 M63.9 53.7 a10 10 0 1 0 .01 0 M63.9 30.3 a10 10 0 1 0 .01 0 M77.7 11.3 a10 10 0 1 0 .01 0',fill:true,c:'#252a27'},{d:'M100.0 5.5 a8.5 8.5 0 1 0 .01 0 M122.3 12.8 a8.5 8.5 0 1 0 .01 0 M136.1 31.8 a8.5 8.5 0 1 0 .01 0 M136.1 55.2 a8.5 8.5 0 1 0 .01 0 M122.3 74.2 a8.5 8.5 0 1 0 .01 0 M100.0 81.5 a8.5 8.5 0 1 0 .01 0 M77.7 74.2 a8.5 8.5 0 1 0 .01 0 M63.9 55.2 a8.5 8.5 0 1 0 .01 0 M63.9 31.8 a8.5 8.5 0 1 0 .01 0 M77.7 12.8 a8.5 8.5 0 1 0 .01 0',fill:true,c:'#c9d1d8'},{d:'M97.0 7.6 a3.4000000000000004 3.4000000000000004 0 1 0 .01 0 M119.4 14.9 a3.4000000000000004 3.4000000000000004 0 1 0 .01 0 M133.2 33.9 a3.4000000000000004 3.4000000000000004 0 1 0 .01 0 M133.2 57.4 a3.4000000000000004 3.4000000000000004 0 1 0 .01 0 M119.4 76.4 a3.4000000000000004 3.4000000000000004 0 1 0 .01 0 M97.0 83.6 a3.4000000000000004 3.4000000000000004 0 1 0 .01 0 M74.7 76.4 a3.4000000000000004 3.4000000000000004 0 1 0 .01 0 M60.9 57.4 a3.4000000000000004 3.4000000000000004 0 1 0 .01 0 M60.9 33.9 a3.4000000000000004 3.4000000000000004 0 1 0 .01 0 M74.7 14.9 a3.4000000000000004 3.4000000000000004 0 1 0 .01 0',fill:true,c:'#f7f9fb'},{d:'M100.0 24.5 a27.5 27.5 0 1 0 .01 0',sw:2.6,c:'#a3acb4'},{d:'M105.4 26.9 a4.8 4.8 0 1 0 .01 0 M114.8 32.4 a4.8 4.8 0 1 0 .01 0 M120.3 41.8 a4.8 4.8 0 1 0 .01 0 M120.3 52.6 a4.8 4.8 0 1 0 .01 0 M114.8 62.0 a4.8 4.8 0 1 0 .01 0 M105.4 67.5 a4.8 4.8 0 1 0 .01 0 M94.6 67.5 a4.8 4.8 0 1 0 .01 0 M85.2 62.0 a4.8 4.8 0 1 0 .01 0 M79.7 52.6 a4.8 4.8 0 1 0 .01 0 M79.7 41.8 a4.8 4.8 0 1 0 .01 0 M85.2 32.4 a4.8 4.8 0 1 0 .01 0 M94.6 26.9 a4.8 4.8 0 1 0 .01 0',fill:true,c:'#c9d1d8'},{d:'M100.0 37.5 a14.5 14.5 0 1 0 .01 0',sw:2.4,c:'#a3acb4'},{d:'M108.0 52.0 L113.0 52.0 M106.9 56.0 L111.3 58.5 M104.0 58.9 L106.5 63.3 M100.0 60.0 L100.0 65.0 M96.0 58.9 L93.5 63.3 M93.1 56.0 L88.7 58.5 M92.0 52.0 L87.0 52.0 M93.1 48.0 L88.7 45.5 M96.0 45.1 L93.5 40.7 M100.0 44.0 L100.0 39.0 M104.0 45.1 L106.5 40.7 M106.9 48.0 L111.3 45.5',sw:1.8,c:'#a3acb4'},{d:'M100.0 44.5 a7.5 7.5 0 1 0 .01 0',fill:true,c:'#c9d1d8'},{d:'M97.4 46.4 a3 3 0 1 0 .01 0',fill:true,c:'#f7f9fb'}],
 // editor window: title bar with traffic lights, indented coloured code lines, cursor
 code:[{d:'M14 26 h172 v148 h-172 Z',sw:5,c:D},{d:'M14 26 h172 v24 h-172 Z',fill:true,c:D},
   {d:'M30 38 a5 5 0 1 0 .01 0',fill:true,c:R},{d:'M46 38 a5 5 0 1 0 .01 0',fill:true,c:Y},{d:'M62 38 a5 5 0 1 0 .01 0',fill:true,c:G},
   {d:'M30 72 h40',sw:8,c:P},{d:'M78 72 h50',sw:8,c:B},
   {d:'M50 94 h30',sw:8,c:P},{d:'M88 94 h66',sw:8,c:Y},
   {d:'M50 116 h56',sw:8,c:B},{d:'M114 116 h24',sw:8,c:W},
   {d:'M70 138 h46',sw:8,c:G},
   {d:'M30 158 h12',sw:8,c:P},{d:'M52 150 v18',sw:5,c:W}],
 // Divr: laptop + phone side by side; their screens get the real screenshots (see obra.js SCR)
 devices:[{d:'M4 40 h132 v88 h-132 Z',sw:6,c:W},{d:'M-2 131 h144 l-8 11 h-128 Z',fill:true,c:'#b9c0ba'},
   {d:'M156 70 h32 a8 8 0 0 1 8 8 v100 a8 8 0 0 1 -8 8 h-32 a8 8 0 0 1 -8 -8 v-100 a8 8 0 0 1 8 -8 Z',sw:5,c:W},{d:'M165 75 h14',sw:3,c:W}],
 // 'Proyectos' / 'Projects' written in bricks, with code braces around
 projects:[{text:document.documentElement.lang==='en'?'projects':'proyectos',font:'700 28px "JetBrains Mono", monospace',x:100,y:110},{d:'M20 66 q-10 0 -10 10 v8 q0 8 -7 8 q7 0 7 8 v8 q0 10 10 10 M180 66 q10 0 10 10 v8 q0 8 7 8 q-7 0 -7 8 v8 q0 10 -10 10',sw:5,c:G},{d:'M40 138 h120',sw:5,c:'#c79bff'}],
 // API chapter: a terminal window; obra.js types a request and its JSON response inside it
 terminal:[{d:'M8 24 h184 v152 h-184 Z',sw:5,c:'#b9c0ba'},{d:'M8 24 h184 v18 h-184 Z',fill:true,c:'#3a403c'},
   {d:'M20 28 a5 5 0 1 0 .01 0',fill:true,c:R},{d:'M34 28 a5 5 0 1 0 .01 0',fill:true,c:Y},{d:'M48 28 a5 5 0 1 0 .01 0',fill:true,c:G}],
 // CrossFit: a lifter in four poses; obra.js morphs the bricks from one to the next as you scroll (floor > hips > shoulders > overhead)
 lift0:[{d:'M100 92 a9 9 0 1 0 .01 0',fill:true,c:W},{d:'M100 112 L110 140 L84 152 L92 186 M110 140 L128 152 L118 186',sw:9,c:W},{d:'M102 116 L82 168 M102 116 L118 168',sw:6,c:W},{d:'M20 150 h12 v40 h-12 Z M168 150 h12 v40 h-12 Z',fill:true,c:R},{d:'M10 156 h9 v28 h-9 Z M181 156 h9 v28 h-9 Z',fill:true,c:B},{d:'M32 170 h136',sw:5,c:'#b9c0ba'}],
 lift1:[{d:'M100 36 a9 9 0 1 0 .01 0',fill:true,c:W},{d:'M100 56 L100 122 L86 186 M100 122 L114 186',sw:9,c:W},{d:'M100 66 L80 122 M100 66 L120 122',sw:6,c:W},{d:'M20 104 h12 v40 h-12 Z M168 104 h12 v40 h-12 Z',fill:true,c:R},{d:'M10 110 h9 v28 h-9 Z M181 110 h9 v28 h-9 Z',fill:true,c:B},{d:'M32 124 h136',sw:5,c:'#b9c0ba'}],
 lift2:[{d:'M100 40 a9 9 0 1 0 .01 0',fill:true,c:W},{d:'M100 60 L100 124 L86 186 M100 124 L114 186',sw:9,c:W},{d:'M100 68 L80 86 L84 66 M100 68 L120 86 L116 66',sw:6,c:W},{d:'M20 44 h12 v40 h-12 Z M168 44 h12 v40 h-12 Z',fill:true,c:R},{d:'M10 50 h9 v28 h-9 Z M181 50 h9 v28 h-9 Z',fill:true,c:B},{d:'M32 64 h136',sw:5,c:'#b9c0ba'}],
 lift3:[{d:'M100 52 a9 9 0 1 0 .01 0',fill:true,c:W},{d:'M100 72 L100 132 L86 186 M100 132 L114 186',sw:9,c:W},{d:'M100 78 L74 30 M100 78 L126 30',sw:6,c:W},{d:'M20 8 h12 v40 h-12 Z M168 8 h12 v40 h-12 Z',fill:true,c:R},{d:'M10 14 h9 v28 h-9 Z M181 14 h9 v28 h-9 Z',fill:true,c:B},{d:'M32 28 h136',sw:5,c:'#b9c0ba'}],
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
const RES={lift0:46,lift1:46,lift2:46,lift3:46,terminal:52,devices:56,projects:76,name:56,sky:84,code:40,phone:36,globe:40,dots:24,barbell:34,plane:40,pad:40,candles:34,mail:32};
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
