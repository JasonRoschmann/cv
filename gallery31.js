(()=>{
const q=s=>document.querySelector(s),root=q('#world28'),pic=q('#image28'),keys=q('#keys28')
const sources=[...document.querySelectorAll('.strip17 img')]
const topics=[
['Orakel','NPC-Dialoge','Ein Schlüsselwort kann die richtige Antwort auslösen und der Dialog trotzdem unverständlich bleiben.','Ich prüfte bei neun NPCs Auslöser und Antwort zusammen und korrigierte elf Stellen.',2],
['Insel','Kartenwerkzeuge','Welche Objekte reagieren im Spiel auf eine Aktion?','Mein Scanner erfasste in Rookgaard, Thais und Carlin 6.333 interaktive Objekte auf rund 194.000 Feldern.',1],
['Pyramide','Questwege','In Rookgaard war eine Höhle innen begehbar. Vom Tempel aus führte aber kein Weg hinein.','Ich nahm 13 von 14 Platzierungen zurück und ergänzte die Prüfung im Karteneditor.',0],
['Königin','Dialogprüfung','Ein erfolgreicher Serverstart sagt wenig darüber aus, ob der Spieler im Gespräch weiterkommt.','Für die Prüfung verglich ich die Schlüsselwörter mit den zugehörigen Antworten der NPCs.',2],
['Siegel','Wegsuche','Wie lässt sich prüfen, ob ein Ziel über mehrere Ebenen erreichbar ist?','Eine Breitensuche ab dem Tempel erfasste 93.961 erreichbare Felder auf sechs Ebenen.',0],
['Ausrüstung','Beutetabellen','Ich überarbeitete die Beute von zehn Monstern und prüfte die Änderungen im Spiel.','Ein Life Crystal beim Drachen bestätigte den Eintrag. Ein einzelner Fund belegt noch keine Drop-Rate.',3]]
let generation=0
const mode=q('#mode30'),frame=q('#art28'),caption=q('#caption28'),legend=q('#legend28')
const cdn=url=>url.replace('https://raw.githubusercontent.com/Ethaan/mintwall/','https://cdn.jsdelivr.net/gh/Ethaan/mintwall@')
function enlarge(big){
 frame.classList.toggle('zoom31',big)
 mode.textContent=big?'Einpassen':'Vergrößern'
 mode.setAttribute('aria-expanded',String(big))
 frame.tabIndex=big?0:-1
 frame.scrollTop=frame.scrollLeft=0
}
mode.onclick=()=>enlarge(!frame.classList.contains('zoom31'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&frame.classList.contains('zoom31'))enlarge(false)})
function choose(i){
 const request=++generation
 box.hidden=i!==5;if(i===5)toggle(true)
 const [title,topic,question,answer,chapter]=topics[i]
 for(const [k,b] of [...keys.children].entries())b.setAttribute('aria-pressed',String(k===i))
 const src=sources[i],url=src.src
 enlarge(false);pic.hidden=true;mode.disabled=true;legend.hidden=false
 legend.textContent='Referenzkarte · Spielbild lädt'
 caption.textContent=src.parentElement.getAttribute('aria-label')
 q('.source28 a').href=url
 let done=false
 function load(link){
 const img=new Image()
 img.referrerPolicy='no-referrer'
 img.onload=()=>{
 if(done||request!==generation)return
 done=true
 pic.alt=src.parentElement.getAttribute('aria-label')
 pic.src=link;pic.hidden=false;mode.disabled=false;legend.hidden=true
 caption.textContent='Mintwall · '+pic.alt
 }
 img.onerror=()=>{if(done||request!==generation)return
 if(link===url)mirror()
 else legend.textContent='Referenzkarte · Spielbild nicht verfügbar'
 }
 img.src=link
 }
 let tried=false
 function mirror(){if(tried||done||request!==generation)return;tried=true;load(cdn(url))}
 load(url);setTimeout(mirror,1600)
 setTimeout(()=>{if(!done&&request===generation)legend.textContent='Referenzkarte · Spielbild nicht verfügbar'},6000)
 q('#log28').innerHTML='<p><b>'+topic+' » </b>'+question+'</p><p><b>Jason » </b>'+answer+'</p>'
 q('#open28').onclick=()=>document.querySelectorAll('#entries14 button')[chapter]?.click()
}
topics.forEach(([t],i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>choose(i);keys.append(b)})
const box=q('#inspect29'),lens=q('#lens29 img'),ring=q('#ring29'),offline=q('#offline29')
const gear=[
 ['Armbrust','Crossbow',1074,248,'Links im Ausrüstungsfenster trägt die Figur eine Armbrust. Die Munition liegt in einem eigenen Feld.','https://tibiawiki.com.br/Crossbow'],
 ['Bolzen','Munition',1149,287,'Die Zahl 52 steht direkt am Stapel. Sie zählt die verbleibenden Geschosse. Die Anzeige unter dem Stapel gehört zur Tragkraft.','https://tibiawiki.com.br/Crossbow'],
 ['Rucksack','Backpack',1149,213,'Der braune Rucksack sitzt rechts neben dem Helm. Erst beim Öffnen wäre zu sehen, was die Figur darin trägt.','https://www.tibiawiki.com.br/index.php?title=Backpack'],
 ['Helm','Kopfplatz',1112,199,'Der rote Helm ist am Kopfplatz ausgerüstet. Die genaue Variante lässt sich aus dieser Aufnahme allein nicht sicher bestimmen.',''],
 ['Stiefel','Fußplatz',1112,309,'Unter der Beinkleidung ist der Fußplatz zu sehen. Einen Bewegungsbonus kann man aus dem Bild allein nicht ableiten.','']
]

function inspect(k){

 const [title,type,x,y,note,url]=gear[k]
 q('#lens29').dataset.label=title
 ring.style.left=(x-1047)/176*100+'%';ring.style.top=(y-167)/176*100+'%'
 q('#read29').innerHTML='<strong>'+type+'</strong><p>'+note+'</p>'+(url?'<a target="_blank" rel="noopener" href="'+url+'">TibiaWiki ↗</a>':'')
 ;[...q('#pick29').children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===k)))
}
gear.forEach(([label],k)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>inspect(k);q('#pick29').append(b)})
function toggle(open){

 q('#zoom29').setAttribute('aria-pressed',String(open))
 q('#whole29').setAttribute('aria-pressed',String(!open))
 q('.sheet29').hidden=!open
}
q('#whole29').onclick=()=>toggle(false);q('#zoom29').onclick=()=>toggle(true)
const fallback=()=>{
 if(lens.naturalWidth)return
 lens.hidden=true;ring.hidden=true
 offline.innerHTML='<a target="_blank" rel="noopener" href="'+sources[5].src+'">Mintwall-Bild direkt öffnen ↗</a>'
 q('#lens29').classList.add('diagram29')
}
const delay=setTimeout(fallback,4500)
lens.onload=()=>{clearTimeout(delay);q('#lens29').classList.remove('diagram29');offline.hidden=true;ring.hidden=false;lens.hidden=false}
lens.onerror=()=>{if(lens.src.startsWith('https://raw.'))lens.src=cdn(sources[5].src);else fallback()}
lens.src=sources[5].src
q('#lens29').onclick=e=>{
 if(lens.hidden)return
 const bounds=e.currentTarget.getBoundingClientRect()
 const x=1047+176*(e.clientX-bounds.left)/bounds.width,y=167+176*(e.clientY-bounds.top)/bounds.height
 const distances=gear.map(a=>Math.hypot(a[2]-x,a[3]-y))
 if(Math.min(...distances)<22)inspect(distances.indexOf(Math.min(...distances)))
}
box.before(keys)
inspect(0);choose(0)
function motion(){q('.scope28 img').src=document.body.classList.contains('still')?'field27.png':'field27.gif'}
new MutationObserver(motion).observe(document.body,{attributes:true,attributeFilter:['class']});motion()
})()
;(()=>{
const data=[
['Demon Armor','Rüstung','Wer seine Waffe behalten will, kann stattdessen den Rüstungsplatz verbessern. Vergleiche dafür zuerst die bereits getragene Rüstung.'],
['Magic Sword','Schwert','Für eine Figur mit trainiertem Schwertkampf zählt, ob die neue Klinge die bisherige Waffe ersetzt. Der Wert einer Axt allein sagt darüber wenig aus.'],
['Stonecutter Axe','Axt','Eine Axt nutzt das Axttraining der Figur. Für die Wahl sind deshalb die bisher trainierte Waffenart und die aktuelle Ausrüstung entscheidend.'],
['Present Box','Sammlerstück','Die Schachtel enthält den Annihilation Bear. Damit wählst du ein Erinnerungsstück statt eines Ausrüstungsgegenstands.']]
function draw(c,i){
const g=c.getContext('2d')
const p=(color,...coords)=>{g.fillStyle=color;g.beginPath();for(let j=0;j<coords.length;j+=2)g.lineTo(coords[j],coords[j+1]);g.closePath();g.fill()}
const r=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)}
const gold='#fab64b',light='#fff0a1',dark='#24172a',red='#aa2c36',ice='#a5eaff',white='#efffff',steel='#5b789a'
r(5,28,23,2,'#14121c')
if(i===0){
 for(let side=0;side<2;side++){
 g.save();if(side){g.translate(32,0);g.scale(-1,1)}
 p(dark,16,8,7,3,1,7,2,17,7,16,8,28,16,30)
 p(red,16,10,8,5,3,8,3,14,9,13,10,26,16,28)
 p('#e14a36',3,8,7,5,13,8,8,12,3,12)
 p(gold,2,4,8,8,5,9)
 p('#702034',16,17,9,12,10,20,16,24)
 for(let y of [11,18,23])p(gold,9,y,16,y+3,16,y+5,9,y+1)
 r(5,10,3,1,light);g.restore()}
 r(14,12,4,5,gold);r(15,13,2,3,ice)
}else if(i<3){
 for(let a=0;a<22;a++){r(4+a,25-a,4,4,dark);r(5+a,26-a,2,2,gold)}
 if(i===1){
 p(steel,9,20,24,4,30,2,28,9,13,24)
 p(white,9,20,24,4,30,2,12,21)
 p(ice,12,21,30,2,26,10,13,23)
 p(gold,4,14,10,17,17,24,18,29,12,24,6,18)
 r(9,19,4,4,'#4051aa');r(10,19,2,2,ice)
 }else{
 p(steel,9,4,19,6,28,15,30,24,23,21,13,11)
 p(white,9,4,19,5,26,2,24,8,16,11)
 p('#7ac1d1',11,5,18,7,15,10)
 p(ice,22,12,27,10,30,24,25,20)
 r(17,9,6,6,gold);r(18,10,4,4,red);r(19,10,2,1,light)
 }
 r(3,26,4,4,gold);r(4,26,2,2,light)
}else{
 r(5,12,22,16,'#7c182d');r(6,14,14,13,red);r(4,9,24,5,'#e8503e');r(4,9,24,1,'#ffb065')
 r(13,9,5,19,gold);r(14,9,1,18,light);r(5,20,22,3,gold)
 p(gold,16,10,7,8,6,4,11,3,16,8,21,3,26,4,25,8)
 r(10,5,2,2,dark);r(20,5,2,2,dark)
 }
 const pixels=g.getImageData(0,0,32,32)
 for(let a=3;a<pixels.data.length;a+=4)pixels.data[a]=pixels.data[a]>128?255:0
 g.putImageData(pixels,0,0)
}
const list=document.querySelector('#loot28'),detail=document.querySelector('#detail28')
data.forEach(([name,type,text],i)=>{
 const btn=document.createElement('button');btn.innerHTML='<canvas aria-hidden="true" width="32" height="32"></canvas><strong>'+name+'</strong>'
 draw(btn.firstChild,i);btn.onclick=()=>{for(const b of list.children)b.setAttribute('aria-pressed',String(b===btn));detail.innerHTML='<strong>'+type+' · '+name+'</strong><p>'+text+'</p>'};list.append(btn)
})
list.firstChild.click()
document.querySelector('#lootTest28').onclick=()=>document.querySelectorAll('#entries14 button')[3]?.click()
})()