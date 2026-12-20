const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],media=matchMedia('(prefers-reduced-motion: reduce)');
let paused=media.matches;
function sync(){document.body.classList.toggle('still',paused);q('#fx').textContent=paused?'▶ Motion':'Ⅱ Motion';q('#chart13').hidden=paused;document.getAnimations().forEach(a=>{if(paused&&a.effect?.target?.closest('#journal,.wirePath,#atlas10'))a.finish()});q('#chart13').style.display=paused?'none':'block';q('#still13').hidden=!paused}
media.onchange=()=>{paused=media.matches;sync()};q('#fx').onclick=()=>{paused=!paused;sync()};sync();
q('#full').hidden=!document.fullscreenEnabled;q('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{q('#full').hidden=true}};
document.onfullscreenchange=()=>q('#full').textContent=document.fullscreenElement?'Verlassen':'Vollbild';
;(()=>{const towns=[["Rookgaard",32097,32219,7,172,39,["Rat","Spider","Bug"]],["Thais",32369,32241,7,92,32,["Rat","Orc","Minotaur"]],["Carlin",32360,31782,7,73,27,["Bug","Troll","Spider"]],["Kazordoon",32649,31925,11,188,27,["Dwarf Soldier","Dwarf","Rotworm"]],["Ab'Dendriel",32732,31634,7,164,13,["Ghoul","Skeleton","Troll"]],["Edron",33217,31814,8,81,28,["Rotworm","Poison Spider","Deer"]],["Darashia",33213,32454,1,85,15,["Rotworm","Wasp","Scarab"]],["Venore",32957,32076,7,60,5,["Rotworm","Snake","Rat"]],["Ankrahmun",33194,32853,8,364,4,["Mummy","Scarab","Larva"]]],nav=document.querySelector('#towns11'),pin=document.querySelector('.map11 i'),read=document.querySelector('#read11');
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
