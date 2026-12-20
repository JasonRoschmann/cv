const el=id=>document.getElementById(id);
const motion=matchMedia('(prefers-reduced-motion:no-preference)');
const photos=[['dk-gold.webp','Parfumöle am Strand'],['dk-hamburg.webp','Flakon in der Speicherstadt'],['dk-strand.webp','Parfumöl vor dem Meer'],['showcase/duftreise.webp','Shopansicht der Duftreise']];
let index=0;
function slide(delta){
 index=(index+delta+photos.length)%photos.length;
 const img=el('shot');
 [img.src,img.alt]=photos[index];
 el('counter').textContent='0'+(index+1)+' / 04';
 document.querySelectorAll(".thumbs button").forEach((btn,i)=>btn.setAttribute("aria-pressed",i===index));
 if(!paused)img.animate([{opacity:.35},{opacity:1}],{duration:300,easing:'ease-out'});
}
el('prev').onclick=()=>slide(-1);
el('next').onclick=()=>slide(1);
function plot(views){
 const data=views?[9526,15170,17413,19935,24972,50933,52612]:[400,511,575,947,975,1212,1376];
 el('growth').textContent=views?'+452 % Impressionen':'+244 % Klicks';
 el('views').setAttribute('aria-pressed',views);
 el('clicks').setAttribute('aria-pressed',!views);
 el('chart').innerHTML=data.map((n,i)=>'<div>'+n.toLocaleString('de-DE')+'<em style="height:'+130*n/data[6]+'px"></em>'+'Mai Jun Jul Aug Sep Okt Nov'.split(' ')[i]+'</div>').join('');
}
el('clicks').onclick=()=>plot(false);
el('views').onclick=()=>plot(true);
plot(false);
el('cost').oninput=function(){
 const cpa=90-this.value;
 el('amount').textContent=this.value+' €';
 el('result').textContent=cpa+' € maximaler CPA · '+Math.round(10000/cpa).toLocaleString('de-DE')+' % Netto-ROAS';
};
el('scrub').oninput=function(){
 const n=Number(this.value),img=new Image();
 img.onload=()=>{if(+this.value===n){el('frame').src=img.src;el('num').textContent=(n+1)+' / 43'}};
 img.onerror=()=>{if(+this.value===n)el('num').textContent='Bild nicht verfügbar'};
 img.src='showcase/h-'+String(n).padStart(3,'0')+'.avif';
};
document.querySelectorAll('.wave').forEach(w=>{
 for(let i=0;i<48;i++){
 const bar=document.createElement('em');
 bar.style.height=8+Math.abs(Math.sin(i*.26)*Math.cos(i*.9))*75+'%';
 bar.style.animationDelay=-i*.09+'s';
 w.append(bar);
 }
});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}
}));
document.querySelectorAll('h2,.pair').forEach(node=>observer.observe(node));

const dial=el('scrub');
let manual=false;
dial.addEventListener('pointerdown',()=>manual=true);
dial.addEventListener('input',()=>manual=true);
const reel=new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting)return;
 reel.disconnect();
 if(paused||!motion.matches||manual||navigator.connection?.saveData)return;
 let n=21;
 function play(){
 if(paused||manual||!motion.matches||document.hidden)return;
 n+=2;
 if(n>42)return;
 const image=new Image();
 image.onload=()=>{
 if(paused||manual||!motion.matches)return;
 el('frame').src=image.src;
 dial.value=n;
 el('num').textContent=(n+1)+' / 43';
 setTimeout(play,125);
 };
 image.src='showcase/h-'+String(n).padStart(3,'0')+'.avif';
 }
 play();
},{threshold:.4});
reel.observe(el('frame'));
let paused=!motion.matches,heroIndex=0,visible=false,inGrid=false;
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const deck=[['jason-studio.webp','Porträt','Jason Roschmann'],['dk-hamburg.webp','Duftkumpels','Flakon in Hamburg'],['serum-002.jpg','AtopicV','Wirkstoffmotiv'],['showcase/h-021.avif','NK24','Kurier vor dem Store']];
function changeHero(delta){
 heroIndex=(heroIndex+delta+deck.length)%deck.length;
 const target=document.querySelector('.portrait'),[url,title,alt]=deck[heroIndex];
 target.src=url;target.alt=alt;
 el('caption').textContent='0'+(heroIndex+1)+' / 04　'+title;
 if(!paused) target.animate([{clipPath:'inset(0 100% 0 0 round 20px)'},{clipPath:'inset(0 0 0 0 round 20px)'}],{duration:450,easing:'cubic-bezier(.23,1,.32,1)'});
}
el('forward').onclick=()=>changeHero(1);
el('back').onclick=()=>changeHero(-1);
document.querySelectorAll('.thumbs button').forEach((btn,i)=>btn.onclick=()=>slide(i-index));
el('device').onclick=function(){
 const desktop=document.querySelector('.serum').classList.toggle('desktop');
 const img=document.querySelector('.serum img+img');
 img.src=desktop?'serum-desktop.webp':'serum-007.jpg';
 img.alt=desktop?'AtopicV am Desktop':'AtopicV auf dem Smartphone';
 this.textContent=desktop?'Mobilen Entwurf ansehen ↗':'Desktop-Entwurf ansehen ↗';
 if(!paused)img.animate([{opacity:.1},{opacity:1}],{duration:300});
};
function hamburg(){
 document.querySelector('time').textContent=new Date().toLocaleTimeString('de-DE',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit'});
}
hamburg();setInterval(hamburg,30000);
function progress(){
 el('progress').style.scale=(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+' 1';
}
addEventListener('scroll',progress,{passive:true});progress();
function preview(){
 el('loop').src=inGrid&&!paused&&!navigator.connection?.saveData?'nk24.gif':'showcase/h-021.avif';
}
new IntersectionObserver(([e])=>{inGrid=e.isIntersecting;preview()}).observe(el('loop'));
// Project a rotating trefoil, drawing the far side of the tube first.
let angle=0,raf,lastTick=0;
function draw(){
 const {sin,cos,PI}=Math,points=[];
 for(let i=0;i<320;i++){
 const t=i*PI/160,r=81+39*cos(3*t),x=r*cos(2*t),y=r*sin(2*t),z=49*sin(3*t);
 const u=x*cos(angle)-z*sin(angle),v=z*cos(angle)+x*sin(angle);
 const k=.48+.23*sin(angle*1.7);
 points.push([180+u,180+y*cos(k)-v*sin(k),v*cos(k)+y*sin(k)]);
 }
 ctx.clearRect(0,0,360,360);
 for(const [x,y,z] of points.sort((a,b)=>a[2]-b[2])){
 const g=ctx.createRadialGradient(x-9,y-12,1,x,y,29);
 g.addColorStop(0,'#ffffee');g.addColorStop(.24,'#edff86');g.addColorStop(.48,'#d7fb42');g.addColorStop(.72,'#95b700');g.addColorStop(.91,'#546007');g.addColorStop(1,'#eaff79');
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,29,0,2*PI);ctx.fill();
 }
}
function tick(t){
 if(paused||!visible)return;
 if(t-lastTick>40){angle+=Math.min(70,t-lastTick)*.00057;lastTick=t;draw()}
 raf=requestAnimationFrame(tick);
}
function resume(){cancelAnimationFrame(raf);if(visible&&!paused)raf=requestAnimationFrame(tick)}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;resume()}).observe(canvas);
function applyMotion(){
 document.body.classList.toggle('paused',paused);
 el('pause').textContent=paused?'▶':'Ⅱ';
 el('pause').setAttribute('aria-label',paused?'Bewegung starten':'Bewegung pausieren');
 if(paused)document.querySelector('flow-editor').stop?.();
 preview();resume();
}
el('pause').onclick=()=>{paused=!paused;applyMotion()};
motion.addEventListener('change',()=>{paused=!motion.matches;applyMotion()});
draw();applyMotion();

const clubVideo=document.querySelector('.clubfront video');
let playingArea=false;
function syncClub(){
 const animate=playingArea&&!paused&&!document.hidden&&!navigator.connection?.saveData;
 if(animate)clubVideo.play().catch(()=>{});else clubVideo.pause();
 el('mascot').src=animate?'community.gif':'club-icon.webp';
}
new IntersectionObserver(([entry])=>{playingArea=entry.isIntersecting;syncClub()},{threshold:.1}).observe(clubVideo);
document.addEventListener('visibilitychange',syncClub);
el('pause').addEventListener('click',syncClub);
motion.addEventListener('change',syncClub);