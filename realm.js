const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],media=matchMedia('(prefers-reduced-motion: reduce)');
let paused=media.matches;
function sync(){document.body.classList.toggle('still',paused);q('#fx').textContent=paused?'▶ Motion':'Ⅱ Motion';q('#chart13').hidden=paused;for(const img of all('#scan19,#mini19'))img.src=paused?'radar19.png':'radar19.gif';document.getAnimations().forEach(a=>{if(paused&&a.effect?.target?.closest('#journal,.wirePath,#atlas10'))a.finish()});q('#chart13').style.display=paused?'none':'block';q('#still13').hidden=!paused;window.dispatchEvent(new Event("empire-motion"))}
media.onchange=()=>{paused=media.matches;sync()};q('#fx').onclick=()=>{paused=!paused;sync()};sync();
q('#full').hidden=!document.fullscreenEnabled;q('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{q('#full').hidden=true}};
document.onfullscreenchange=()=>q('#full').textContent=document.fullscreenElement?'Verlassen':'Vollbild';
;(()=>{const towns=window.territory15=[["Rookgaard",32097,32219,7,172,39,["Rat","Spider","Bug"]],["Thais",32369,32241,7,92,32,["Rat","Orc","Minotaur"]],["Carlin",32360,31782,7,73,27,["Bug","Troll","Spider"]],["Kazordoon",32649,31925,11,188,27,["Dwarf Soldier","Dwarf","Rotworm"]],["Ab'Dendriel",32732,31634,7,164,13,["Ghoul","Skeleton","Troll"]],["Edron",33217,31814,8,81,28,["Rotworm","Poison Spider","Deer"]],["Darashia",33213,32454,1,85,15,["Rotworm","Wasp","Scarab"]],["Venore",32957,32076,7,60,5,["Rotworm","Snake","Rat"]],["Ankrahmun",33194,32853,8,364,4,["Mummy","Scarab","Larva"]]],nav=document.querySelector('#towns11'),pin=document.querySelector('.map11 i'),read=document.querySelector('#read11');
towns.forEach(([name,x,y,z,total,surface,kinds])=>{
const btn=document.createElement('button');btn.textContent=name;nav.append(btn);btn.onclick=()=>{
 for(const b of nav.children)b.setAttribute('aria-pressed',btn===b);
 pin.style.left=(x-31800)/16.2+'%';pin.style.top=(y-31350)/16.2+'%';
 read.innerHTML='<strong>'+name+' · '+total+' Gruppen</strong><em style="width:'+total/364*100+'%"></em>'+surface+' an der Oberfläche · '+(total-surface)+' auf anderen Ebenen<br>'+kinds.join(' · ');
 if(!paused)read.querySelector('em').animate([{transform:'scaleX(0)',transformOrigin:'left'},{transform:'scaleX(1)',transformOrigin:'left'}],{duration:320,easing:'ease-out'})
}
});nav.firstChild.click()
})();

q('#nextCity').onclick=()=>{const b=all('#towns11 button');b[(b.findIndex(x=>x.getAttribute('aria-pressed')==='true')+1)%b.length].click()};
q('#ank').onclick=()=>q('#towns11 button:last-child').click();
for(const img of all('.portrait img,.gallery img')){function fail(){img.onerror=null;if(img.closest('.portrait')){img.closest('.portrait').classList.add('maponly');img.src='atlas.webp';img.alt='Tibia 7.4 · Referenzkarte';q('.portrait small').textContent='Tibia 7.4 · Referenzkarte'}else{img.style.display='none';img.nextElementSibling.textContent+=' · bei CipSoft ansehen'}}img.onload=()=>img.closest('.portrait')?.classList.add('ready');img.onerror=fail;if(img.complete){if(img.naturalWidth)img.onload();else fail()}}
function play(id){q('#film').innerHTML='<iframe allow="autoplay; fullscreen" title="CipSoft · Tibia" src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1"></iframe>';q('#film').scrollIntoView({block:'center'})}
q('#watch12').onclick=()=>play('OpAaLT_PTCU');q('#years').onclick=()=>play('-EN7Ou5BtBo');
const links=all('nav a');function highlight(){const active=links.filter(a=>q(a.hash).getBoundingClientRect().top<=150).at(-1)||links[0];links.forEach(a=>a.classList.toggle('active',a===active))}
addEventListener('scroll',highlight,{passive:true});highlight();
{
 const send=document.querySelector('#send8'),loss=document.querySelector('#loss8'),point=document.querySelector('.wirePath i'),log=document.querySelector('.wire8 output');
 send.onclick=async()=>{
  send.disabled=loss.disabled=true;
  const pass=async(reverse)=>{
   const end=point.parentNode.clientWidth-point.clientWidth;
   if(!paused)await point.animate([{transform:'translateX('+(reverse?end:0)+'px)'},{transform:'translateX('+(reverse?0:end)+'px)'}],{duration:620,easing:'ease-in-out'}).finished;
   point.style.transform='translateX('+(reverse?0:end)+'px)';
  };
  log.textContent='Client → Server · '+JSON.stringify({event:'ping',id:1});
  await pass(false);
  if(loss.checked)log.textContent='Keine Antwort · Der Hinweg funktioniert. Prüfe den Rückweg zum Client.';
  else{log.textContent='Server → Client · Antwort gesendet';await pass(true);log.textContent='Antwort bestätigt · '+JSON.stringify({event:'pong',id:1})}
  send.disabled=loss.disabled=false;
 }
}

{
 const box=document.querySelector('.mentor9'),output=box.querySelector('output');
 box.oninput=()=>{
 const [m,a,x]=[...box.querySelectorAll('input')].map(e=>{e.previousElementSibling.textContent=e.value;return +e.value});
 output.textContent=m<50?'Mentor braucht Level 50.':a>30?'Lehrling darf höchstens Level 30 haben.':'+'+Math.floor(x/10)+' EP Gruppenbonus';
 };box.oninput()
}
const reports=[
['Questwege','Im Spiel geprüft · Rookgaard','Die Höhle war begehbar. Der Eingang fehlte.','Der Server startete und die Felder waren frei. Erst beim Spielen fiel auf, dass die Höhle vom übrigen Rookgaard aus unerreichbar war. Ich nahm 13 von 14 Platzierungen zurück und ergänzte die Prüfung in Remere’s Map Editor.','Eine Breitensuche ab dem Tempel fand auf sechs Ebenen 93.961 erreichbare Felder und 15 mögliche Verstecke. Diese Kandidaten mussten anschließend einzeln geprüft werden.','Kartentest · Mai 2026'],
['Kartenwerkzeuge','Laufzeitscan · Rookgaard, Thais und Carlin','Welche Objekte reagieren im Spiel?','Mein Kartenscanner untersuchte in drei Städten rund 194.000 Felder und erfasste 6.333 interaktive Objekte. Für die Hebel an Brücke und Mauer in Rookgaard legte ich eindeutige Action-IDs fest.','Ich dokumentierte zehn Hebel, darunter eine Folge aus vier Schaltern für ein Rätsel. Einzelne Funktionen waren noch Platzhalter.','Git · de4d224 / dc07527 / 91b8d71'],
['NPC-Dialoge','Qualitätsprüfung · 9 NPCs','Elf Korrekturen an den Dialogen','Ein Gespräch kann technisch funktionieren und trotzdem unpassend klingen. Deshalb prüfte mein Werkzeug für jeden NPC das Schlüsselwort und die zugehörige Antwort gemeinsam.','Vier Kriterien bestimmten die Bewertung. Passt die Antwort zur Vorlage, ergibt sie im Kontext Sinn, ist sie freundlich und klingt sie nach der jeweiligen Figur? Für diese Prüfung genügten feste Regeln.','Dialogprüfung · Mai 2026'],
['Beute und Raids','Beute im Spiel geprüft · Raids implementiert','Ein Life Crystal beim Drachen','Ich überarbeitete die Beutetabellen von zehn Monstern. Beim Drachen bestätigte ein Fund im Spiel, dass der Life Crystal tatsächlich vergeben wurde. Die Häufigkeit lässt sich aus einem Fund nicht ableiten.','Für zeitgesteuerte Boss-Raids implementierte ich getrennte Belohnungen für den letzten Treffer und den höchsten verursachten Schaden.','Git · 9271d46 / 068ff8b'],
['Ehre und Outfits','Mit Testfigur geprüft','Von Exemplar zu Legend','Beim Freischalten eines mythischen Outfits stieg die Ehre meiner Testfigur von 131 auf 231 Punkte. Damit wechselte auch der Rang von Exemplar zu Legend.','Das Mentorensystem verbindet den Abschluss einer Ausbildung mit dem Ehrensystem. Die gemeinsame Erfahrung fließt außerdem in das Gruppenprotokoll ein.','Git · b88af55 / d7a6143 / 250509a'],
['Client und Server','Nachrichtentest · OTClient und TFS','Vom Client zum Server und zurück','Ich prüfte mit einem Testspieler, ob eine JSON-Nachricht auf dem Server ankommt und die Antwort wieder im Client erscheint. Der Test deckte beide Übertragungsrichtungen ab.','Zusätzlich verglich ich 99 vorbereitete Dateien auf mögliche ID-Konflikte und prüfte 76 API-Methoden im Quellcode. In der Serverkonsole weiter unten kannst du den Rückweg simulieren.','Privater Testbetrieb · 2026']
];
const list14=q('#entries14'),article=q('#report14');
reports.forEach(([name,tag,title,first,second,ref],i)=>{
 const btn=document.createElement('button');btn.textContent='0'+(i+1)+'  '+name;list14.append(btn);
 btn.onclick=()=>{
  for(const item of list14.children)item.setAttribute('aria-pressed',item===btn);
  article.innerHTML='<small>'+tag+'</small><h3>'+title+'</h3><p>'+first+'</p>'+(i?'':'<div class="meter14" aria-hidden="true">'+'<i></i>'.repeat(14)+'</div>')+'<p>'+second+'</p><code>'+ref+'</code>';
  if(!paused){article.animate([{opacity:.55,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});all('.meter14 i').forEach((el,k)=>el.animate([{opacity:0},{opacity:1}],{duration:120,delay:k*42,fill:'backwards'}))}
 }
});list14.firstChild.click();

;(()=>{
const refs=[
['Magic Wall','u5UGA5cOog0AAAAd/tibia-magic-wall','https://tenor.com/view/tibia-magic-wall-sudden-death-sd-bless-gif-14845032'],
['Tibia · Szene 02','uPyv0l-7gIQAAAAd/tibia','https://tenor.com/view/tibia-gif-27600707'],
['Tibia · Szene 03','3bB1sEG8ex8AAAAd/tibia','https://tenor.com/view/tibia-gif-22073088']];
let chosen=-1,request=0;
const plates=[["docs/screenshots/rookgaard-oracle.png","Rookgaard","Das Orakel","NPC-Dialoge"],["docs/screenshots/draconia-island.png","Draconia","Die Insel","Kartenwerkzeuge"],["docs/screenshots/draconia.png","Pyramide","Draconia · obere Ebene","Questwege"],["docs/screenshots/banshee-queen.png","Ghostlands","Queen of the Banshees","NPC-Dialoge"],["docs/screenshots/banshee-seals.png","Siegel","Banshee Quest · sieben Siegel","Questwege"],["docs/screenshots/ornamented-shield.png","Plains of Havoc","Krendoraks Höhle","Beute und Raids"]],primary='https://raw.githubusercontent.com/Ethaan/mintwall/263b5b0b01b689861ebe3c13a605e6badd1ed3ee/',backup='https://cdn.jsdelivr.net/gh/Ethaan/mintwall@263b5b0b01b689861ebe3c13a605e6badd1ed3ee/';
const plate=q('#ref17'),caption=q('#caption17'),tabs=all('.strip17 button');
function loadImage17(img,path,failed){
 img.classList.remove('decoded17');img.onload=()=>{if(img.naturalWidth)img.classList.add('decoded17')};
 if(img.complete&&img.naturalWidth)img.onload();
 img.onerror=()=>{if(img.src===primary+path){img.src=backup+path}else{img.onerror=null;failed()}};
 if(img.complete&&!img.naturalWidth)img.onerror()
}
tabs.forEach((b,k)=>{const thumb=b.querySelector('img');loadImage17(thumb,plates[k][0],()=>thumb.hidden=true);b.onclick=()=>select17(k)});
function select17(index){
 chosen=-1;display();
 const [path,place,label,topic]=plates[index];
 q('#name17').textContent=place+' · '+label;
 caption.hidden=false;plate.hidden=false;plate.alt=place+' · '+label+' / Mintwall';
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
 const note=q('#note15');note.textContent='Client-Referenz von Mintwall · keine Empire-Aufnahme';
 const link=q('#origin15');link.hidden=false;link.textContent='Empire: '+topic+' ↓';link.href='#journal';link.removeAttribute('target');
 link.onclick=()=>{if(q('#viewer15').classList.contains('big'))q('#expand16').click();all('#entries14 button').find(b=>b.textContent.includes(topic))?.click()};
 plate.onerror=null;plate.src=primary+path;const currentRequest=request;setTimeout(()=>{if(request===currentRequest&&!plate.hidden&&!plate.classList.contains('decoded17'))note.textContent='Referenzbild lädt · Karte bleibt sichtbar'},3500);
 loadImage17(plate,path,()=>{plate.hidden=true;caption.hidden=true;note.textContent='Kartenansicht · Referenzbild bei Mintwall öffnen';link.href='https://github.com/Ethaan/mintwall/blob/263b5b0b01b689861ebe3c13a605e6badd1ed3ee/'+path;link.target='_blank';link.textContent='Bild ↗';link.onclick=null})
}
function display(){plate.hidden=true;caption.hidden=true;tabs.forEach(b=>b.setAttribute("aria-pressed","false"));plate.onerror=null;q("#origin15").onclick=null;q("#origin15").target="_blank";q("#video16").hidden=true;q("#video16").replaceChildren();
 const n=++request,photo=q('#scene15'),note=q('#note15'),source=q('#origin15');
 photo.hidden=true;photo.removeAttribute('src');source.hidden=chosen<0;
 all('#clips15 button').forEach((el,k)=>el.setAttribute('aria-pressed',chosen===k&&!paused));
 if(chosen<0||paused){note.textContent='Referenzkarte · Tibia 7.4';source.hidden=true;return}
 const [label,key,url]=refs[chosen];source.textContent='Tenor ↗';source.href=url;note.textContent='Spielszene wird geladen …';
 const img=new Image();img.referrerPolicy='no-referrer';setTimeout(()=>{if(n===request&&photo.hidden)note.textContent='Karte · GIF bei Tenor öffnen'},4500);
 img.onload=()=>{if(n!==request)return;photo.referrerPolicy='no-referrer';photo.alt=label;photo.src=img.src;photo.hidden=false;note.textContent='Community-GIF · keine Empire-Aufnahme'};
 img.onerror=()=>{if(n===request)note.textContent='Karte · GIF extern ansehen'};
 img.src='https://media1.tenor.com/m/'+key+'.gif'
}
all('#clips15 button').forEach((b,k)=>b.onclick=()=>{chosen=k;if(paused){paused=false;sync()}else display()});
q('#still15').onclick=()=>{chosen=-1;display()};
q('#movie16').onclick=()=>{chosen=-1;display();q('#video16').hidden=false;q('#video16').innerHTML='<iframe title="Tibia · Offizieller Trailer" allow="autoplay; fullscreen" src="https://www.youtube-nocookie.com/embed/OpAaLT_PTCU?autoplay=1"></iframe>';q('#note15').textContent='Originalspiel · CipSoft / YouTube';q('#origin15').hidden=false;q('#origin15').href='https://www.youtube.com/watch?v=OpAaLT_PTCU';q('#origin15').textContent='YouTube ↗'};
window.addEventListener('empire-motion',()=>{if(plate.hidden)display()});select17(0);
const towns=window.territory15;
const shuffle=a=>{let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
let route,r,points,hint,solved,results;
function restart(){route=shuffle(towns);r=points=0;results=[];show()}
function score(){q('#step15').textContent='Ort '+Math.min(9,r+1)+' / 9';q('#points15').textContent=points+' / 18 Punkte';q('#track15').innerHTML=route.map((_,i)=>'<i class="'+(results[i]===undefined?(i===r?'now':''):results[i]?'ok':'miss')+'"></i>').join('')}
function show(){
 solved=hint=false;score();q('#answers15').replaceChildren();q('#answer15').textContent='';q('#next15').hidden=true;q('#help15').hidden=false;
 if(r===9){q('#monsters15').textContent='Spurensuche abgeschlossen';q('#answer15').textContent=results.filter(Boolean).length+' von 9 Orten erkannt. '+points+' Punkte.';q('#help15').hidden=true;q('#reset15').focus({preventScroll:true});return}
 const city=route[r];q('#monsters15').textContent=city[6].join(' · ');
 const group=shuffle([city,...shuffle(towns.filter(t=>t!==city)).slice(0,2)]);
 group.forEach(t=>{const b=document.createElement('button');b.textContent=t[0];q('#answers15').append(b);
 b.onclick=()=>{
 if(solved)return;solved=true;const correct=t===city;results.push(correct);points+=correct?(hint?1:2):0;score();
 all('#answers15 button').forEach((a,i)=>{a.disabled=true;if(group[i]===city)a.classList.add('ok');else if(a===b)a.classList.add('miss')});
 q('#answer15').textContent=(correct?'Richtig! ':'Gesucht war ')+city[0]+' · '+city[4]+' Gruppen, davon '+city[5]+' an der Oberfläche.';
 q('#help15').hidden=true;q('#next15').hidden=false;q('#next15').textContent=r===8?'Ergebnis →':'Nächster Ort →';q('#next15').focus({preventScroll:true})
 }});
 if(!paused)q('#monsters15').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:240,easing:'steps(5)'})
}
q('#help15').onclick=()=>{if(solved)return;hint=true;q('#help15').hidden=true;q('#answer15').textContent='Ortsname mit '+route[r][0].length+' Zeichen, beginnt mit '+route[r][0][0]+'. '+route[r][4]+' Spawn-Gruppen.'};
q('#reset15').onclick=restart;q('#next15').onclick=()=>{if(!solved)return;r++;show();q('#answers15 button')?.focus({preventScroll:true})};restart()
})();
;(()=>{
const knight=q('#knight16');
function ready(){if(knight.naturalWidth){knight.parentNode.classList.add('loaded');q('#artist16').textContent='Artwork © CipSoft'}else q('#artist16').textContent='Empire · Serverprojekt'}
knight.onload=knight.onerror=ready;if(knight.complete)ready();
let i=0;
function city(n){
 i=(n+9)%9;const [name,x,y,z,total,surface,kinds]=window.territory15[i],pin=q('.mini16 i');
 const X=(x-31800)/16.2,Y=(y-31350)/16.2;
 const row=q('.window14 img:first-child'),cross=q('.cross14');
 const win=q(".window14"),ratio=2.7*win.clientWidth/win.clientHeight;const left=Math.max(-170,Math.min(0,50-2.7*X)),top=Math.max(100-ratio*100,Math.min(0,50-ratio*Y));
 row.style.left=left+'%';row.style.top=top+'%';row.style.transform='none';row.alt=name+' · Referenzkarte 7.4';
 cross.style.left=(left+X*2.7)+'%';cross.style.top=(top+Y*ratio)+'%';
 q('#place16').textContent=name;q('#event18').textContent=name+' · '+total+' Spawn-Gruppen · '+surface+' an der Oberfläche';pin.style.left=(x-31800)/16.2+'%';pin.style.top=(y-31350)/16.2+'%';
 q('#loc16').innerHTML='<strong>'+total+' Gruppen</strong><em style="--p:'+100*surface/total+'%"></em>'+surface+' an der Oberfläche<br>'+kinds.join('<br>');
}
q('#prev16').onclick=()=>{city(i-1);q('#still15').click()};q('#next16').onclick=()=>{city(i+1);q('#still15').click()};city(0);
for(const a of all('.right16 a[href="#atlas10"]'))a.onclick=()=>all('#towns11 button')[i].click();
all('#towns11 button').forEach((a,k)=>a.addEventListener('click',()=>city(k)));new ResizeObserver(()=>city(i)).observe(q(".window14"));
const big=q('#expand16'),viewer=q('#viewer15');
function enlarge(on){viewer.classList.toggle('big',on);big.setAttribute('aria-pressed',on);big.textContent=on?'Schließen':'Großansicht';for(const el of all('header,footer,main>section:not(#gate),#gate>.intro,#gate>.facts,.desk16>aside,.cmd16'))el.inert=on;big.focus({preventScroll:true})}
big.onclick=()=>enlarge(!viewer.classList.contains('big'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&viewer.classList.contains('big'))enlarge(false)});
q('#log16').onclick=()=>{if(viewer.classList.contains('big'))enlarge(false);q('#still15').click();location.hash='journal';q('#entries14 button').focus({preventScroll:true})};
q('.cmd16 a:last-child').onclick=()=>q('#trailer12 details').open=true
})();
;(()=>{
const pin=q('#pin18');
pin.onclick=()=>{pin.setAttribute('aria-pressed',!document.body.classList.toggle('wide18'))};
function unfold(target){
 const el=target?.closest('section.closed18');if(el)el.querySelector('.fold18').click()
}
for(const head of all('main>section:not(#gate)>h2')){
 const parent=head.parentElement,b=document.createElement('button'),title=head.innerText;
 b.className='fold18';head.append(b);
 function set(closed){parent.classList.toggle('closed18',closed);b.textContent=closed?'+':'−';b.setAttribute('aria-expanded',!closed);b.setAttribute('aria-label',title+(closed?' öffnen':' einklappen'))}
 b.onclick=()=>set(!parent.classList.contains('closed18'));set(false)
}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)unfold(document.getElementById(a.hash.slice(1)))},true);
window.addEventListener('hashchange',()=>unfold(document.getElementById(location.hash.slice(1))));
for(const link of all('.strip17 button'))link.addEventListener('click',()=>q('#event18').textContent='Bildarchiv · '+link.title+' · Referenz von Mintwall');
q('#still15').addEventListener('click',()=>q('#event18').textContent='Karte · '+q('#place16').textContent);
q('#movie16').addEventListener('click',()=>q('#event18').textContent='Tibia · Offizieller Trailer von CipSoft')
})();
;(()=>{
const rows=[
 ['Karte','Rookgaard','Tempel als Startpunkt festgelegt.'],
 ['Wegsuche','6 Ebenen','93.961 erreichbare Felder ermittelt.'],
 ['Questtest','13 / 14','Platzierungen nach Sichtprüfung zurückgenommen.'],
 ['NPC-Dialoge','9 NPCs','11 Korrekturen an den Antworten.'],
 ['Beute','Drache','Life Crystal im Spiel gefunden.'],
 ['Ehre','131 → 231','Rang der Testfigur von Exemplar auf Legend gestiegen.']
];
const list=q('#events19'),btn=q('#review19');
let pointer=0,auto=!paused,timer,inView=false;
function paint(){
 list.replaceChildren();
 for(const [i,[name,tag,copy]] of rows.entries()){
  const b=document.createElement('button');b.setAttribute('aria-pressed',pointer===i);
  b.innerHTML='<span>'+String(i+1).padStart(2,'0')+' / '+name+'</span><b>'+tag+'</b><span>'+copy+'</span>';
  b.onclick=()=>{pointer=i;auto=false;paint();list.children[i].focus({preventScroll:true});schedule()};list.append(b)
 }
}
function schedule(){
 clearTimeout(timer);
 btn.textContent=paused?'Weiter →':auto?'Ⅱ Ablauf anhalten':'▶ Ablauf starten';
 if(!auto||paused||!inView||document.hidden)return;
 timer=setTimeout(()=>{if(!list.contains(document.activeElement)){pointer=(pointer+1)%rows.length;paint()}schedule()},3100)
}
btn.onclick=()=>{if(paused){pointer=(pointer+1)%rows.length;paint()}else auto=!auto;schedule()};
window.addEventListener('empire-motion',schedule);document.addEventListener('visibilitychange',schedule);
new IntersectionObserver(([e])=>{inView=e.isIntersecting;schedule()}).observe(list);paint();schedule()
})();