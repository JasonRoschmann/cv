(()=>{
'use strict';
const byId=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const buttons=[...document.querySelectorAll('.switcher button')];
const photos=byId('courier'),dial=byId('frameDial');
const files=new Map();let sequence=0;
function updateFrame(n){
 n=Math.min(42,Math.max(0,Math.round(n)));dial.value=n;
 const requested=++sequence;
 const url='showcase/h-'+String(n).padStart(3,'0')+'.avif';
 if(!files.has(n)){
  const img=new Image();img.src=url;
  files.set(n,img.decode().then(()=>url,()=>null));
  if(files.size>7)files.delete(files.keys().next().value);
 }
 files.get(n).then(src=>{
  if(requested!==sequence)return;
  photos.src=src||'nk24.png';byId('frameLabel').textContent=src?String(n+1).padStart(2,'0')+' / 43':'–';
  byId('frameState').textContent=src?'Originalsequenz':'Statische Vorschau';
 });
}
let motion;
photos.parentElement.addEventListener('pointermove',ev=>{
 if(reduced.matches||ev.pointerType!=='mouse')return;
 const r=photos.getBoundingClientRect();
 const n=Math.round(42*(ev.clientX-r.left)/r.width);
 cancelAnimationFrame(motion);
 motion=requestAnimationFrame(()=>{if(n!==Number(dial.value))updateFrame(n)});
});
dial.oninput=()=>updateFrame(Number(dial.value));byId('resetFrame').onclick=()=>updateFrame(21);
function select(i){
 buttons.forEach((b,j)=>{
 const view=byId(b.getAttribute('aria-controls'));view.hidden=j!==i;
 b.setAttribute('aria-pressed',String(i===j));
 if(i===j&&!reduced.matches)view.animate([{opacity:.5,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:225,easing:'ease-out'});
 });
 
}
buttons.forEach((b,i)=>b.onclick=()=>select(i));
const data=[['Mai',400,9526],['Juni',511,15170],['Juli',575,17413],['August',947,19935],['September',975,24972],['Oktober',1212,50933],['November',1376,52612]];
const fmt=v=>v.toLocaleString('de-DE');
const ratio=v=>v.toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:1})+' %';
const bars=document.querySelector('.bars');
data.forEach(([name,clicks,impr],i)=>{
 const btn=document.createElement('button');btn.type='button';
 btn.innerHTML='<i style="height:'+clicks/1376*73+'%"></i><span>'+name.slice(0,3)+'</span>';
 btn.setAttribute('aria-label',name+' 2026, '+fmt(clicks)+' Klicks');
 btn.onclick=()=>{
  [...bars.children].forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
  byId('clickCount').textContent=fmt(clicks);byId('monthName').textContent=name;
  byId('clickRate').textContent=ratio(100*clicks/impr)+' Klickrate';
  byId('impCount').textContent=fmt(impr)+' Impressionen';
  byId('monthNote').textContent=i===6?'Im November kamen 976 Klicks mehr als im Mai. Die Klickrate sank im gleichen Vergleich von 4,2 auf 2,6 %.':i===0?'Mai ist der erste vollständige Monat im Export. Meine Arbeit am Shop begann im Juni. Wähle einen Monat zum Vergleich.':name+' brachte '+fmt(clicks-data[i-1][1])+' Klicks mehr als '+data[i-1][0]+'. Die Impressionen stiegen um '+ratio((impr/data[i-1][2]-1)*100)+'.';
 };
 bars.append(btn);
});
bars.lastElementChild.click();
const wave=document.querySelector('.sampleWave');
for(let i=0;i<36;i++){const tick=document.createElement('i');tick.style.height=(9+76*Math.abs(Math.sin(.3*i)*Math.cos(1.34*i)))+'%';wave.append(tick)}
let fault=false;
function setFlow(done){
 const render=byId('renderState'),save=byId('persistState');
 render.textContent=fault&&!done?'Fehler':'Fertig';render.classList.toggle('warn',fault&&!done);
 save.textContent=done?'Gespeichert':fault?'Ausstehend':'Fehler';save.classList.toggle('warn',!done);
 byId('jobCount').textContent=done&&fault?'1':'0';
 byId('retryJob').textContent=done?'Zurücksetzen':fault?'Clip erneut rendern':'Status erneut speichern';
 byId('storyState').textContent=done?(fault?'Der erste Versuch lieferte kein Video. Ein neuer Renderauftrag war nötig. Der Clip ist jetzt fertig.':'Der Status ist gespeichert. Der fertige Clip wurde wiederverwendet. Es war kein neuer Renderauftrag nötig.'):(fault?'Der Renderauftrag ist abgebrochen. Diesmal gibt es noch keinen Clip. Das Team muss die Produktion erneut starten.':'Das Video ist fertig. Nur die Rückmeldung fehlt. Ein weiterer Renderauftrag würde unnötig Rechenzeit kosten.');
 byId('retryJob').onclick=()=>setFlow(!done);
}
byId('switchFault').onclick=()=>{fault=!fault;setFlow(false)};setFlow(false);
const hero=document.querySelector('.hero'),face=hero.querySelector('.osface');
let tilt;hero.addEventListener('pointermove',ev=>{
 if(ev.pointerType!=='mouse'||reduced.matches)return;
 cancelAnimationFrame(tilt);tilt=requestAnimationFrame(()=>{const box=hero.getBoundingClientRect(),rx=(ev.clientX-box.left)/box.width-.5,ry=(ev.clientY-box.top)/box.height-.5;
 face.style.transform='perspective(850px) rotateY('+(rx*8)+'deg) rotateX('+(-ry*6)+'deg)';});
});
hero.addEventListener('pointerleave',()=>{cancelAnimationFrame(tilt);face.style.transform='none'});
})();

(()=>{
const id=x=>document.getElementById(x);
const mobile=matchMedia('(max-width:820px)').matches;
const body=document.body;
const nk=id('nk');
const examples=[
['/ask Wie finde ich einen Artikel im Club?','Eine passende Quelle ist vorhanden. Der Bot kann die Antwort auf diesen Beitrag stützen.'],
['/ask Wie verbinde ich das?','Womit möchtest du dich verbinden? Ohne den Namen des Werkzeugs fehlt die nötige Information.'],
['/ask Wie wird das Wetter morgen?','In den Club-Artikeln gibt es dafür keine passende Quelle. Für Wettervorhersagen brauchst du aktuelle Wetterdaten.']];
const chips=[...document.querySelectorAll('.mockChoices button')];
chips.forEach((b,i)=>b.onclick=()=>{
chips.forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));id('mockQ').textContent=examples[i][0];id('mockA').textContent=examples[i][1];
});
chips[0].click();
const views=[...document.querySelectorAll('section.view')];
function sync(){
 const open=body.classList.contains('app-open'),unlocked=body.classList.contains('unlocked');
 if(mobile){
 id('lock').inert=unlocked;
 id('homescreen').inert=!unlocked||open;
 id('main').inert=!open;
 id('appbar').inert=!open;id('hindic').inert=!open;
 }
 views.forEach(v=>v.inert=!v.classList.contains('on'));
 document.querySelectorAll('#nav .nav').forEach(n=>{if(n.classList.contains('on'))n.setAttribute('aria-current','page');else n.removeAttribute('aria-current')});
}
new MutationObserver(sync).observe(body,{attributes:true,attributeFilter:['class']});
views.forEach(v=>new MutationObserver(sync).observe(v,{attributes:true,attributeFilter:['class']}));
sync();
function prepareNK(){
 if(nk.open&&!id('courier').hasAttribute('src'))id('frameDial').dispatchEvent(new Event('input'));
}
prepareNK();
window.remember=function(anchor){
 if(!anchor||window.travelling||location.hash==='#'+anchor)return;
 try{history.pushState(null,'','#'+anchor)}catch{history.replaceState(null,'','#'+anchor)}
};
function route(){
 const key=location.hash.slice(1)||'home';let dest=id(key);
 window.travelling=true;
 try{
 if(mobile&&key==='apps'){body.classList.add('booted','unlocked');window.phoneClose();return}
 if(!dest&&key==='apps')dest=id('home');
 const view=dest?.closest('section.view');if(!view)return;
 if(dest.closest('[hidden]')&&dest.closest('#skills'))document.querySelector('.atf [data-f="alle"]').click();
 window.revealCase(dest);
 window.switchSection(view.dataset.view);
 if(mobile){body.classList.add('booted','unlocked');window.phoneOpen(view.dataset.view,null)}
 sync();const align=()=>{if(dest===view)return;view.scrollTop+=dest.getBoundingClientRect().top-view.getBoundingClientRect().top-(parseFloat(getComputedStyle(dest).scrollMarginTop)||14)};
 requestAnimationFrame(align);
 }finally{window.travelling=false}
}
window.addEventListener('popstate',route);
document.querySelectorAll('.projectcase').forEach(d=>{
 d.addEventListener('toggle',()=>{if(d===nk)prepareNK()});
 d.querySelector('summary').addEventListener('click',()=>window.remember(d.open?'projekte':d.id));
 d.querySelector('.fold').addEventListener('click',()=>window.remember('projekte'));
});
document.querySelector('.l-unlock').onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();e.currentTarget.click()}};
if(mobile){
 let last='',origin=null;
 document.querySelectorAll('[data-app]').forEach(x=>x.addEventListener('click',()=>origin=x));
 const switchFocus=()=>{
 const next=body.classList.contains('app-open')?'app':body.classList.contains('unlocked')?'home':'lock';
 if(next===last)return;last=next;sync();
 if(next==='app')id('backbtn').focus({preventScroll:true});
 if(next==='home')(origin||document.querySelector('.widget')).focus({preventScroll:true});
 };
 new MutationObserver(switchFocus).observe(body,{attributes:true,attributeFilter:['class']});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&body.classList.contains('app-open'))window.phoneClose()});
}
})();
