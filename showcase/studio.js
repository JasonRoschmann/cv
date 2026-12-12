(()=>{
'use strict';
const byId=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const buttons=[...document.querySelectorAll('.switcher button')];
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
 sync();const align=()=>{if(dest===view)return;view.scrollTop+=dest.getBoundingClientRect().top-view.getBoundingClientRect().top-Math.max(14,parseFloat(getComputedStyle(dest).scrollMarginTop)||0)};
 requestAnimationFrame(align);
 }finally{window.travelling=false}
}
window.addEventListener('popstate',route);
document.querySelectorAll('.projectcase').forEach(d=>{
 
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
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!id('siteLens').open&&body.classList.contains('app-open'))window.phoneClose()});
}
})();

;(()=>{const sites=[["NK24 STORE", "Kundenauftrag · Einzelhandel", "nk24.png", "Was gibt es heute im Laden?", "Für den Hamburger Kiezmarkt habe ich die Website allein umgesetzt. Schon auf der Startseite können Besucher zwischen Kiez, Snacks und Frühstück wechseln. Zwei direkte Wege führen ins Sortiment und zum Café.", "Next.js · TypeScript · Playwright"], ["Haruhana", "Konzept · Gastronomie", "showcase/haruhana.webp", "Ein Tisch oder Essen zum Mitnehmen?", "Ich habe Reservierung und Bestellung direkt im Einstieg platziert. Wer erst stöbern möchte, findet Mittagsgerichte und eine Bildergalerie. Die Navigation bleibt beim Scrollen erreichbar.", "React · TypeScript · CSS"], ["Zur Gondel", "Konzept · Bootsvermietung", "showcase/gondel.webp", "Welches Boot passt zum Ausflug?", "Ich habe sechs Bootstypen in einer Bildübersicht angeordnet. Eine animierte Route zeigt, wie sich die Stimmung auf dem Wasser im Tagesverlauf verändert. Bei reduzierter Bewegung bleibt die Strecke ohne Scrollanimation lesbar.", "JavaScript · GSAP · ScrollTrigger"]];
const get=id=>document.getElementById(id);
const lens=get('siteLens'),img=get('lensImage'),tabs=get('lensTabs');
const gallery=[
[['Startseite','nk24.png'],['Mobil','showcase/mobile.webp'],['Sortiment','showcase/sortiment.webp']],
[['Startseite','showcase/haruhana.webp'],['Galerie','showcase/galerie.webp']],
[['Startseite','showcase/gondel.webp'],['Flotte','showcase/flotte.webp']]];
const set=(key,value)=>get(key).textContent=value;
function openSite(i){
 const [name,kind,,heading,note,tech]=sites[i];
 set('lensName',name);set('lensKind',kind);set('lensHeading',heading);set('lensNote',note);set('lensTech',tech);
 get('lensLive').hidden=i!==0;
 tabs.replaceChildren();
 gallery[i].forEach(([title,path],j)=>{
 const b=document.createElement('button');b.type='button';b.textContent=title;
 b.onclick=()=>{
  for(const el of tabs.children)el.setAttribute('aria-pressed',String(el===b));
  img.alt=name+' · '+title;img.src=path;get('lensLink').href=path;
 };
 tabs.append(b);
 });
 tabs.children[i===0&&innerWidth<560?1:0].click();
 lens.showModal();lens.scrollTop=0;
}
document.querySelectorAll('[data-site]').forEach(b=>b.onclick=()=>openSite(Number(b.dataset.site)));
get('lensClose').onclick=()=>lens.close();
lens.addEventListener('keydown',e=>{
 e.stopPropagation();
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();
  const current=[...tabs.children].findIndex(x=>x.getAttribute('aria-pressed')==='true');
  const next=tabs.children[(current+(e.key==='ArrowRight'?1:-1)+tabs.children.length)%tabs.children.length];
  next.click();next.focus();
 }
});
lens.onclick=e=>{if(e.target===lens){const r=lens.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)lens.close()}};

})();