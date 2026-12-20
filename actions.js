(()=>{
if(current==='duftblick'){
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

document.querySelectorAll('.thumbs button').forEach((btn,i)=>btn.onclick=()=>slide(i-index));

}
if(current==='at-video'){
el('device').onclick=function(){
 const desktop=document.querySelector('.serum').classList.toggle('desktop');
 const img=document.querySelector('.serum img+img');
 img.src=desktop?'serum-desktop.webp':'serum-007.jpg';
 img.alt=desktop?'AtopicV am Desktop':'AtopicV auf dem Smartphone';
 this.textContent=desktop?'Mobilen Entwurf ansehen ↗':'Desktop-Entwurf ansehen ↗';
 if(!paused)img.animate([{opacity:.1},{opacity:1}],{duration:300});
};

}
if(current==='nk'){
el('scrub').oninput=function(){
 const n=Number(this.value),img=new Image();
 img.onload=()=>{if(+this.value===n){el('frame').src=img.src;el('num').textContent=(n+1)+' / 43'}};
 img.onerror=()=>{if(+this.value===n)el('num').textContent='Bild nicht verfügbar'};
 img.src='showcase/h-'+String(n).padStart(3,'0')+'.avif';
};

const dial=el('scrub');
let manual=false;
dial.addEventListener('pointerdown',()=>manual=true);
dial.addEventListener('input',()=>manual=true);
const reel=new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting)return;
 reel.disconnect();
 if(paused||manual||navigator.connection?.saveData)return;
 let n=21;
 function play(){
 if(paused||manual||document.hidden)return;
 n+=2;
 if(n>42)return;
 const image=new Image();
 image.onload=()=>{
 if(paused||manual)return;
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

let inGrid=false;
function preview(){
 el('loop').src=inGrid&&!paused&&!navigator.connection?.saveData?'nk24.gif':'showcase/h-021.avif';
}
new IntersectionObserver(([e])=>{inGrid=e.isIntersecting;preview()}).observe(el('loop'));

window.addEventListener('jr-motion',preview)
}
if(current==='club'){
function avatar(){el('mascot').src=!paused?'community.gif':'club-icon.webp'}
window.addEventListener('jr-motion',avatar);avatar()
}
if(current==='auswahl'){
 const filters=[...document.querySelectorAll('[data-filter]')],tiles=[...document.querySelectorAll('.tile')],input=el('catalogSearch');
 let category='Alle';
 function filter(){
 let n=0;
 const q=input.value.toLocaleLowerCase().trim();
 const show=[];
 tiles.forEach((card,i)=>{
 const c=works[i],ok=(category==='Alle'||category===c.category)&&[c.title,c.summary,c.tools,c.status,c.category].join(' ').toLocaleLowerCase().includes(q);
 card.hidden=!ok;if(ok){show.push(card);n++}
 });
 el('count').textContent=n+' / '+tiles.length;el('empty').hidden=!!n;
 if(!paused){anime.remove(tiles);tiles.forEach(x=>{x.style.opacity=1;x.style.transform=''});anime({targets:show.slice(0,8),translateY:[16,0],opacity:[.5,1],duration:320,delay:anime.stagger(28),easing:'easeOutQuad'})}
 }
 filters.forEach(btn=>btn.onclick=()=>{category=btn.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',b===btn));filter()});
 input.oninput=filter;window.onpageshow=filter
}
if(current==='top'){
 const cards=[...document.querySelectorAll('.choices button')],frames=[...document.querySelectorAll('.feature')];
 let pos=0;
 function choose(i){
 pos=(i+frames.length)%frames.length;
 frames.forEach((f,j)=>{f.hidden=j!==pos});
 cards.forEach((btn,j)=>btn.setAttribute('aria-pressed',j===pos));
 el('featureNo').textContent='0'+(pos+1)+' / 0'+frames.length;
 anime.remove(frames);if(!paused)anime({targets:frames[pos],opacity:[.35,1],translateX:[10,0],duration:240,easing:'easeOutCubic'});
 }
 cards.forEach((btn,i)=>btn.onclick=()=>choose(i));
 el('prevFeature').onclick=()=>choose(pos-1);el('nextFeature').onclick=()=>choose(pos+1);
 el('scene').onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();choose(pos+(e.key==='ArrowLeft'?-1:1))}};
 let start=0;
 el('scene').addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true});
 el('scene').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-start;if(Math.abs(d)>58)choose(pos+(d<0?1:-1))},{passive:true});
}
const steps=[...document.querySelectorAll('.stepDemo button')];
steps.forEach((btn,i)=>btn.onclick=()=>{
 steps.forEach((other,k)=>{other.setAttribute('aria-pressed',k===i);el('illustration-'+k).hidden=k!==i});
 if(!paused)el('illustration-'+i).animate([{opacity:.55,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:210,easing:'cubic-bezier(.23,1,.32,1)'});
});
const consoleView=document.querySelector('profile-console');
if(consoleView){
 consoleView.openMode(({match:'match',skills:'skills',chat:'ask'})[current],false);
 try{const q=sessionStorage.getItem('jros.query');sessionStorage.removeItem('jros.query');
 if(q&&current==='chat'){const input=consoleView.shadowRoot.querySelector('#q');input.value=q;input.form.requestSubmit()}}catch{}
}
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||el('palette').open||e.composedPath().some(n=>n.matches?.('input,textarea,button,canvas,select')))return;
 if(e.key==='Escape'&&document.querySelector('.nextCase')&&!document.body.classList.contains('drawer'))location.href=pages.auswahl;
});
})();