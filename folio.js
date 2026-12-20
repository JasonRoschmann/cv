const el=id=>document.getElementById(id);
const motion=matchMedia('(prefers-reduced-motion:no-preference)');
const photos=[['dk-gold.webp','Parfumöle am Strand'],['dk-hamburg.webp','Flakon in der Speicherstadt'],['dk-strand.webp','Parfumöl vor dem Meer'],['showcase/duftreise.webp','Shopansicht der Duftreise']];
let index=0;
function slide(delta){
 index=(index+delta+photos.length)%photos.length;
 const img=el('shot');
 [img.src,img.alt]=photos[index];
 el('counter').textContent='0'+(index+1)+' / 04';
 if(motion.matches)img.animate([{opacity:.35},{opacity:1}],{duration:300,easing:'ease-out'});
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
 if(!motion.matches||manual||navigator.connection?.saveData)return;
 let n=21;
 function play(){
 if(manual||!motion.matches||document.hidden)return;
 n+=2;
 if(n>42)return;
 const image=new Image();
 image.onload=()=>{
 if(manual||!motion.matches)return;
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