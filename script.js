document.documentElement.classList.add('has-js');
const root = document.documentElement;
const button = document.querySelector('.theme-toggle');
function setTheme(theme) {
  root.dataset.theme = theme;
  button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  button.firstElementChild.textContent = theme === 'dark' ? '☀' : '☾';
  document.querySelector('meta[name=theme-color]').content = theme === 'dark' ? '#0a1224' : '#f5f7f9';
}
let theme = 'dark';
try { theme = localStorage.getItem('portfolio-v3-theme') || 'dark'; } catch {}
setTheme(theme === 'dark' ? 'dark' : 'light');
button.addEventListener('click', () => { const next = root.dataset.theme === 'dark' ? 'light' : 'dark'; setTheme(next); try { localStorage.setItem('portfolio-v3-theme', next); } catch {} });
const toggle = document.querySelector('.menu-toggle'), nav = document.querySelector('nav');
function menu(open) { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); }
toggle.addEventListener('click', () => menu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); toggle.focus(); } });
document.addEventListener('click', e => { if (!nav.contains(e.target) && !toggle.contains(e.target)) menu(false); });
const filters = document.querySelector('.filters'), search = document.querySelector('#pub-search'), year = document.querySelector('#pub-year'), type = document.querySelector('#pub-type');
const publications = [...document.querySelectorAll('.publication')];
function filter() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  publications.forEach(p => { const match = (!query || p.textContent.toLowerCase().includes(query)) && (!year.value || p.dataset.year === year.value) && (!type.value || p.dataset.type === type.value); p.hidden = !match; if (match) count++; });
  document.querySelector('#pub-count').textContent = count ? count + (count === 1 ? ' publication' : ' publications') : 'No publications match your filters.';
}
filters.hidden = false;
[search, year, type].forEach(el => el.addEventListener('input', filter));
filter();
document.querySelector('#year').textContent = new Date().getFullYear();

/* Research filters, navigation, and motion preferences. All content exists in HTML. */
const controls=document.querySelector('.project-controls');
const projects=[...document.querySelectorAll('.project')];
controls.hidden=false;
controls.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
  const value=b.dataset.filter;
  controls.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  projects.forEach(p=>p.hidden=value!=='all'&&p.dataset.category!==value);
}));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window){
 const sectionLinks=[...nav.querySelectorAll('a')];
 const active=new IntersectionObserver(entries=>{
   for(const entry of entries) if(entry.isIntersecting){
     sectionLinks.forEach(a=>a.getAttribute('href')==='#'+entry.target.id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
   }
 },{rootMargin:'-24% 0px -54% 0px',threshold:0});
 sectionLinks.forEach(a=>{const target=document.querySelector(a.getAttribute('href')); if(target)active.observe(target)});
 if(!reduce.matches){
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');reveal.unobserve(e.target)}}),{threshold:.06});
 document.querySelectorAll('.section-head,.project,.publication,.experience-grid,.news-list').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight+30){el.classList.add('reveal-ready');reveal.observe(el);}});
 }
}
/* Original, abstract network artwork. No analytics, external animation library or
   actual scientific results are encoded in this canvas. */
const network=document.querySelector('#network-canvas'), ctx=network.getContext('2d'), motion=document.querySelector('#motion-toggle');
const hero=document.querySelector('.hero');
let width=0,height=0,dpr=1,visible=true,paused=reduce.matches,frame=0,offset=0,prev=0;
let pointer={x:0,y:0};
function viewport(canvas){
 let rect=canvas.getBoundingClientRect(), ratio=Math.min(devicePixelRatio||1,2);
 if(!rect.width||!rect.height)return null;
 const w=Math.round(rect.width),h=Math.round(rect.height);
 if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
 canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);}
 const context=canvas.getContext('2d'); if(!context)return null;
 context.setTransform(ratio,0,0,ratio,0,0);return {context,w,h};
}
function drawNetwork(t=0){
 const dims=viewport(network);if(!dims)return;
 const {context:c,w,h}=dims;c.clearRect(0,0,w,h);
 const light=root.dataset.theme==='light';
 const cx=w*(w<760?.66:.73),cy=h*.48,r=Math.min(w*.35,h*.46);
 let nodes=[];const count=w<760?38:72;
 // Fibonacci sphere with light projection and slow precession; independent of research data.
 const angle=(t*.00020)+pointer.x*.19,tilt=.22+pointer.y*.17;
 for(let i=0;i<count;i++){
  const y=1-2*(i+.5)/count,s=Math.sqrt(1-y*y),a=i*2.39996323+angle;
  const x=Math.cos(a)*s,z=Math.sin(a)*s,yy=y*Math.cos(tilt)-z*Math.sin(tilt),zz=y*Math.sin(tilt)+z*Math.cos(tilt);
  const perspective=1/(1.75-zz*.32);
  nodes.push({x:cx+x*r*perspective*1.4,y:cy+yy*r*perspective,depth:(zz+1)/2,x3:x,y3:yy,z3:zz});
 }
 for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
 const a=nodes[i],b=nodes[j];if(Math.hypot(a.x3-b.x3,a.y3-b.y3,a.z3-b.z3)>.63)continue;
 c.strokeStyle=light?'rgba(24,102,115,'+(.09+.15*a.depth)+')':'rgba(112,221,214,'+(.06+.23*a.depth)+')';c.lineWidth=.8;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
 }
 for(const p of nodes){const radius=1.2+p.depth*2;c.fillStyle=light?'rgba(32,110,116,.65)':'rgba(142,240,229,.82)';c.beginPath();c.arc(p.x,p.y,radius,0,Math.PI*2);c.fill();if(p.depth>.82){c.fillStyle=light?'rgba(50,100,143,.1)':'rgba(119,190,255,.12)';c.beginPath();c.arc(p.x,p.y,8,0,Math.PI*2);c.fill()}}
}
function syncMotion(){motion.textContent=paused?'Play animation':'Pause animation';motion.setAttribute('aria-pressed',String(paused));hero.classList.toggle('motion-paused',paused);}
function tick(time){if(paused||!visible||document.hidden){frame=0;return;}if(!prev)prev=time;offset+=Math.min(time-prev,40);prev=time;drawNetwork(offset);frame=requestAnimationFrame(tick);}
function start(){if(!frame&&!paused&&visible&&!document.hidden){prev=0;frame=requestAnimationFrame(tick)}}
function stop(){if(frame)cancelAnimationFrame(frame);frame=0;prev=0}
if(ctx){
 motion.hidden=false;syncMotion();drawNetwork(offset);start();
 motion.addEventListener('click',()=>{paused=!paused;syncMotion();if(paused){stop();drawNetwork(offset)}else start();});
 hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||paused)return;const r=hero.getBoundingClientRect();pointer={x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5};},{passive:true});
 if('IntersectionObserver' in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)start();else stop()}).observe(hero);
 document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
 reduce.addEventListener?.('change',()=>{paused=reduce.matches;syncMotion();paused?stop():start();drawNetwork(offset)});
 button.addEventListener('click',()=>drawNetwork(offset));
}
/* Six conceptual canvases, custom drawn for this research portfolio.
   They are visual metaphors, not figures, measured values or simulated results. */
const artCanvases=[...document.querySelectorAll('.project-art canvas')];
function paintArt(canvas){
 const dims=viewport(canvas);if(!dims)return;
 const {context:c,w,h}=dims;c.clearRect(0,0,w,h);
 c.save();c.scale(w/600,h/240);
 const W=600,H=240,teal='#75e4d5',blue='#91b7ff',purple='#b6aaff',sub='#89a2bf',white='#e6f4fc',line='#32526c';
 let gr=c.createRadialGradient(330,100,8,330,100,330);gr.addColorStop(0,'#1c3d55');gr.addColorStop(1,'#0b1428');c.fillStyle=gr;c.fillRect(0,0,W,H);
 function path(points,color,width=1.5,dash=[]){c.beginPath();c.setLineDash(dash);points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=color;c.lineWidth=width;c.stroke();c.setLineDash([])}
 function dot(x,y,r,col=teal){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
 function rect(x,y,w,h,fill,stroke=undefined){c.fillStyle=fill;c.fillRect(x,y,w,h);if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.strokeRect(x,y,w,h)}}
 function label(txt,x,y,col=sub,size=12){c.fillStyle=col;c.font='600 '+size+'px DM Sans, sans-serif';c.fillText(txt,x,y)}
 function round(x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.2;c.stroke()}}
 function arrow(a,b,color=teal){path([a,b],color,1.7);const v=Math.atan2(b[1]-a[1],b[0]-a[0]);path([[b[0]-7*Math.cos(v-.45),b[1]-7*Math.sin(v-.45)],b,[b[0]-7*Math.cos(v+.45),b[1]-7*Math.sin(v+.45)]],color,1.7)}
 for(let x=0;x<W;x+=30)path([[x,0],[x,H]],'#8bb6d30c',1);
 for(let y=0;y<H;y+=30)path([[0,y],[W,y]],'#8bb6d30c',1);
 if(canvas.dataset.art==='market'){
   const pos=[[65,60],[120,36],[160,91],[85,135],[145,188],[54,202]];
   pos.forEach((p,i)=>{pos.forEach((q,j)=>{if(j>i&&Math.hypot(p[0]-q[0],p[1]-q[1])<124)path([p,q],line)});arrow(p,[244,120],i%2?blue:teal);dot(...p,8,i%2?blue:teal)});
   round(233,89,132,64,10,'#10263c',teal);label('ORDER BOOK',249,116,white,13);label('CONTINUOUS AUCTION',247,135,sub,9);
   arrow([365,121],[415,121],blue);path([[427,39],[427,200]],line,1.2);
   [54,70,86,102,138,154,170,186].forEach((y,i)=>{let l=[43,67,87,118,111,78,62,36][i];rect(437,y,l,10,i<4?'#6785cc':'#418f83')});
   label('AGENTS',41,22,teal,12);label('LIQUIDITY',433,22,blue,12);
 }else if(canvas.dataset.art==='robotics'){
   rect(40,186,520,2,line);for(let i=0;i<8;i++)path([[40+i*72,186],[12+i*81,240]],line);
   round(210,178,155,23,7,'#193b54',blue);round(250,120,72,61,12,'#365779',blue);
   path([[284,126],[332,79],[398,111],[443,66]],blue,21);path([[284,126],[332,79],[398,111],[443,66]],'#172b41',11);
   [[284,126],[332,79],[398,111],[443,66]].forEach(p=>{dot(...p,14,'#244665');dot(...p,7,teal)});
   path([[443,66],[476,78],[494,61]],teal,5);path([[476,78],[490,96]],teal,5);
   [40,95,150].forEach((y,i)=>{round(37,y,128,35,5,'#13283f',i===1?purple:line);label(['PERCEPTION','REASONING','CONTROL'][i],48,y+22,i===1?purple:white,12);arrow([165,y+17],[222,120],line)});
   path([[420,114],[496,173],[552,114],[552,62]],'#a6a4ff',1.4,[5,5]);label('ASSURANCE',435,195,purple,12);
 }else if(canvas.dataset.art==='regimes'){
   const start=48,end=565;rect(48,32,160,164,'#31577344');rect(208,32,178,164,'#345a524d');rect(386,32,179,164,'#56456c43');
   label('REGIME A',60,50,blue);label('REGIME B',220,50,teal);label('REGIME C',399,50,purple);
   path([[48,196],[565,196]],sub);path([[48,32],[48,196]],sub);
   const pts=[];for(let i=0;i<=110;i++){let x=start+(end-start)*i/110;let y=144-(i/110)*53+Math.sin(i*.26)*15+Math.sin(i*1.22)*(i<35?3:i<74?9:17);pts.push([x,y]);}
   path(pts,teal,3);path([[208,32],[208,196]],blue,1,[5,5]);path([[386,32],[386,196]],purple,1,[5,5]);label('POINT-IN-TIME INFORMATION',48,218,sub,11);
 }else if(canvas.dataset.art==='verification'){
   round(48,30,148,180,12,'#122d43',blue);label('CLAIM',66,58,blue,13);
   [83,102,121,153,172].forEach((y,i)=>rect(66,y,[104,87,111,91,72][i],5,'#7697b2'));
   round(232,61,138,116,10,'#12263e',teal);label('EVIDENCE',253,84,teal,13);[107,128,149].forEach(y=>{dot(256,y,4,teal);rect(268,y-2,74,4,'#80a7bd')});arrow([196,120],[232,120],blue);arrow([370,120],[410,120],teal);
   round(411,72,148,96,10,'#1b3145',purple);label('VERIFY',446,97,white,13);path([[449,121],[463,136],[490,111]],teal,5);label('ABSTAIN IF UNCERTAIN',416,188,sub,10);
 }else if(canvas.dataset.art==='causality'){
   const p=[[88,120],[215,53],[215,185],[352,120],[505,60],[505,179]];
   [[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[1,5]].forEach(([a,b],i)=>arrow(p[a],p[b],i===6?purple:line));
   p.forEach(([x,y],i)=>{dot(x,y,30,'#20374e');dot(x,y,19,i===3?teal:blue);dot(x,y,8,'#102c43')});
   label('INPUT',65,166,sub);label('INTERVENTION',308,172,teal,12);label('COUNTERFACTUAL',441,222,purple,12);
 }else if(canvas.dataset.art==='adaptation'){
   function matrix(x,y,rows,cols,cell,color){for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){rect(x+k*cell,y+r*cell,cell-3,cell-3,(r+k)%3===0?color:'#28435b');}}
   matrix(48,55,7,7,18,'#4d7698');label('BASE WEIGHTS',47,202,blue,12);
   label('+',204,130,white,24);matrix(246,55,7,2,18,teal);matrix(293,55,2,7,18,purple);label('LOW-RANK UPDATE',240,202,teal,12);
   arrow([426,116],[462,116],teal);round(465,77,89,80,9,'#153047',teal);label('ADAPTED',475,110,white,12);label('MODEL',484,128,white,12);
 }
 c.restore();
}
function resize(){drawNetwork(offset);artCanvases.forEach(paintArt)}
if('ResizeObserver' in window){const observer=new ResizeObserver(entries=>entries.forEach(e=>e.target===hero?drawNetwork(offset):paintArt(e.target)));observer.observe(hero);artCanvases.forEach(a=>observer.observe(a));}
else window.addEventListener('resize',resize,{passive:true});
resize();
