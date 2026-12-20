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
let selected=-1,ready=false,art=false,drawNow=()=>{}
const mode=q('#mode30')
const cdn=url=>url.replace('https://raw.githubusercontent.com/Ethaan/mintwall/','https://cdn.jsdelivr.net/gh/Ethaan/mintwall@')
function refresh(){
 pic.hidden=art||!ready
 q('#legend28').hidden=!pic.hidden
 q('#legend28').textContent='Eigene Illustration · '+['Kristallsaal','Flusswacht','Sonnenkammer','Nachtgewölbe','Smaragdsiegel','Schatzkammer'][selected]
 mode.textContent=art?'Mintwall-Bild':'Pixelwelt'
 mode.hidden=!ready
 q('#caption28').textContent=pic.hidden?'Illustration · keine Serveraufnahme':'Mintwall · '+pic.alt
 drawNow()
}
mode.onclick=()=>{art=!art;refresh()}
function choose(i){
 art=i===5;selected=i;box.hidden=i!==5;if(i===5)toggle(true)
 const [title,topic,question,answer,chapter]=topics[i]
 for(const [k,b] of [...keys.children].entries())b.setAttribute('aria-pressed',String(k===i))
 const src=sources[i];pic.hidden=true;pic.alt=src.parentElement.getAttribute('aria-label')
 ready=false;refresh()
 pic.onload=()=>{ready=true;refresh()}
 pic.onerror=()=>{if(pic.src.startsWith('https://raw.'))pic.src=cdn(src.src);else{ready=false;refresh()}}
 pic.src=src.src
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
inspect(0);choose(5)
const canvas=q('#art28 canvas'),g=canvas.getContext('2d')
let seed=337
const rnd=n=>{seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),w,h)}
const line=(x,y,a,b,c)=>{const n=Math.max(Math.abs(a-x),Math.abs(b-y));for(let i=0;i<=n;i++)rect(x+(a-x)*i/n,y+(b-y)*i/n,1,1,c)}
const tint=(pal)=>pal[rnd(pal.length)]
const bank=y=>78+Math.round(19*Math.sin(y*.043)+12*Math.cos(y*.071))
for(let y=0;y<288;y++)for(let x=0;x<480;x++){
 const d=Math.abs(x-bank(y)),path=Math.abs(y-168-5*Math.sin(x/22))<17||Math.abs(x-252)<16&&y>104
 const c=d<31?tint(['#22556a','#1a5066','#234f68','#1a435c']):d<35?tint(['#878569','#485846','#ad9c68']):path?tint(['#91744c','#806440','#a08353','#8e7655']):tint(['#345438','#3e6339','#456b39','#50753a','#375836'])
 rect(x,y,1,1,c)
}
for(let i=0;i<2400;i++){
 const x=rnd(480),y=rnd(288);if(Math.abs(x-bank(y))<36||Math.abs(y-168)<22)continue
 rect(x,y,1+rnd(2),2,tint(['#74903e','#8b9b48','#213c32','#4b753b']))
 if(i%27===0)rect(x+1,y-1,2,2,tint(['#efdb72','#f69955','#ddd8bc']))
}
for(let i=0;i<16;i++){const x=40+i*6;rect(x,148,6,42,'#30221b');rect(x,150,5,38,tint(['#946237','#b58143','#845a38']));rect(x,150,1,38,'#dca95e')}
for(let y of [146,185]){rect(37,y,101,5,'#4e3226');rect(37,y,101,1,'#da9b52');for(let x=38;x<140;x+=24){rect(x,y-5,6,10,'#38241b');rect(x,y-5,5,4,'#c28e52')}}
function wall(x,y,w,h){
 rect(x+4,y+6,w,h,'#192729');rect(x,y,w,h,'#262930')
 for(let j=0;j<h-4;j+=6)for(let k=0;k<w;k+=12){
 const a=x+k,b=y+j
 rect(a,b,11,5,tint(['#737276','#676975','#8b857e','#666773']));rect(a,b,11,1,'#aca79b');rect(a,b,1,5,'#959593');rect(a+2+rnd(7),b+2,2,1,'#555969')
 }
}
function roof(x,y,w,h){
 for(let j=0;j<h;j++){const pad=Math.floor((h-j)*.46)
 rect(x+pad-2,y+j,w-2*pad+4,3,'#211d26')
 for(let k=pad;k<w-pad;k+=4)rect(x+k,y+j,Math.min(4,w-pad-k),1,j%5===0?'#51232b':j%5===1?'#e98c53':tint(['#8b3030','#b14632','#b95331','#9b3632']))
 }
 rect(x,y+h,w,3,'#381e23')
}
function pine(x,y,h){
 rect(x-3,y-10,6,12,'#402817')
 for(let j=0;j<4;j++){
 const height=Math.floor(h*.39),w=Math.floor(h*(.29-.038*j))
 for(let a=0;a<height;a++){
 let dx=Math.floor(w*a/height)+rnd(3),b=y-8-j*Math.floor(h*.19)-height+a
 rect(x-dx,b,dx*2+1,2,'#0e2424')
 rect(x-dx+1,b,dx,1,tint(['#376441','#406d3c','#4d7839']))
 rect(x,b,dx,1,tint(['#163c31','#205036','#1c432f']))
 for(let k=0;k<dx/4;k++)rect(x-rnd(dx+1),b,1,1,'#79974b')
 }
 }
}
for(let x=0;x<510;x+=12)if(Math.abs(x-78)>40)pine(x,16+rnd(36),34+rnd(34))
wall(168,55,168,60);roof(164,14,176,56)
for(let x of [165,303]){wall(x,46,36,84);roof(x-5,5,46,53);rect(x+14,75,8,17,'#1c1522');rect(x+16,77,4,11,'#ffb34b')}
rect(235,78,34,41,'#201725');rect(239,74,26,10,'#201725')
for(let x of [209,281]){rect(x,74,15,28,'#661e31');rect(x,74,15,2,'#f1b650');rect(x+6,80,3,14,'#ffc653');rect(x+3,84,9,3,'#ffc653')}
for(let x of [219,278,149,353]){wall(x,128,12,24);rect(x-1,126,14,4,'#412c26')}
for(let y of [74,108,145,219,251,282,308])for(let x=0;x<495;x+=17){
 if(x>26&&x<136||y<160&&x>142&&x<365||y>160&&x>195&&x<305)continue
 pine(x+rnd(13),y+rnd(14),32+rnd(35))
}
const chestLinks=['Demon Armor','Magic Sword','Stonecutter Axe','Present Box'].map((name,i)=>{
 const b=document.createElement('a');b.href='#vault28';b.setAttribute('aria-label','Truhe öffnen · '+name);b.title=name;b.className='open30';b.textContent='✦'
 b.onclick=()=>q('#loot28').children[i].click()
 q('#art28').append(b);return b
})
function alignChests(){
 const {clientWidth:w,clientHeight:h}=q('#art28'),scale=Math.max(w/480,h/288)
 chestLinks.forEach((b,k)=>{
 b.hidden=!pic.hidden||selected!==5
 b.style.left=(w/2+([87,168,304,385][k]-240)*scale)+'px'
 b.style.top=(h/2-13*scale)+'px'
 b.style.width=Math.max(34,36*scale)+'px';b.style.height=Math.max(35,29*scale)+'px'
 })
}
new ResizeObserver(alignChests).observe(canvas)
const base=document.createElement('canvas');base.width=480;base.height=288;base.getContext('2d').drawImage(canvas,0,0)
const rooms=[]
function room(i){
 if(rooms[i])return rooms[i]
 seed=713+i*37
 const colors=['#68ceff','#b3dc66','#ffe294','#c38aff','#75ebc6','#ff7938'],glint=colors[i]
 const n=i===5?1:0
 const stone=n?['#512c2c','#48282d','#5f3930','#69372b']:['#454350','#575360','#545461','#3c424e']
 rect(0,0,480,288,'#10121a')
 for(let y=0;y<288;y+=12)for(let x=0;x<480;x+=16){
 let lava=n&&(x<56||x>408||((y>175&&y<230)&&(x<144||x>330)))
 if(lava){
 rect(x,y,16,12,tint(['#b5270b','#e05111','#fa7618']))
 for(let k=0;k<32;k++)rect(x+rnd(16),y+rnd(12),rnd(4)+1,1,tint(['#ffbc35','#6e1612','#ffd35d']))
 }else{
 rect(x,y,15,11,tint(stone));rect(x,y,15,1,'#ffffff28');rect(x,y,1,11,'#ffffff20')
 for(let j=0;j<7;j++)rect(x+rnd(14),y+rnd(10),1+rnd(2),1,tint(['#ffffff14','#09051342']))
 }}
 wall(48,20,384,44)
 for(const x of [72,143,310,380]){
  rect(x,22,25,40,'#161521');rect(x+4,18,17,14,'#161521')
  rect(x+5,23,15,32,glint);rect(x+11,20,3,38,'#35292e');rect(x+4,36,17,3,'#35292e')
  for(let k=0;k<5;k++)rect(x+3,57+k*3,20,2,glint+'44')
 }
 rect(183,64,114,224,'#291522')
 rect(187,64,106,224,n?'#872418':i===3?'#462454':'#21425c')
 for(const x of [190,286])for(let y=65;y<288;y+=8){
 rect(x,y,4,8,'#ce9b52');rect(x-1,y+2,6,3,'#f3d996');rect(x+1,y+3,2,1,'#6e371c')}
 for(let a=0;a<5;a++)wall(151+a*6,105-a*9,180-a*12,10)
 for(let x of [111,343])for(let y of [86,166,245]){
 rect(x-12,y+4,38,10,'#16101f90')
 wall(x-10,y-2,24,12)
 for(let k=0;k<16;k++)rect(x-7+k,y-41,1,39,['#342b35','#514455','#857579','#aa9291','#7f6a64','#544453'][Math.min(5,Math.floor(k/3))])
 wall(x-10,y-49,24,10);rect(x-9,y-50,22,2,'#d0ac72')
 }
 function chest(x,y){
 rect(x-2,y+2,36,25,'#1c1114');rect(x,y,32,23,'#602915')
 for(let k=0;k<4;k++){rect(x+1,y+k*6,30,4,'#a45829');rect(x+1,y+k*6,30,1,'#cd7840')}
 for(let a of [3,25]){rect(x+a,y,4,23,'#dda94d');rect(x+a+1,y,1,22,'#fff0a5')}
 rect(x,y+9,32,2,'#25151a');rect(x+12,y+7,8,7,'#ffd262');rect(x+15,y+9,2,4,'#271523')
 }
 for(let x of [75,156,292,373])chest(x-4,120)
 for(let a=0;a<110;a++){const x=75+rnd(324),y=147+rnd(108);if(x>185&&x<295)continue;rect(x,y,4,3,'#9b591b');rect(x,y,3,1,'#ffde68')}
 for(let x of [151,327]){rect(x,16,3,79,'#503325');rect(x-10,23,24,49,'#421728');rect(x-9,24,22,44,'#982930');rect(x-2,29,6,33,'#f5ba66');rect(x-6,40,14,4,'#f9d984')}
 const vignette=g.createRadialGradient(240,150,62,240,150,262);vignette.addColorStop(0,'#00000000');vignette.addColorStop(1,'#0a0311b8');g.fillStyle=vignette;g.fillRect(0,0,480,288)
 const layer=document.createElement('canvas');layer.width=480;layer.height=288;layer.getContext('2d').drawImage(canvas,0,0)
 return rooms[i]=layer
}
function vaultPaint(){
 g.drawImage(room(selected),0,0)
 const c=['#68ceff','#b3dc66','#ffe294','#c38aff','#75ebc6','#ff7938'][selected]
 for(let x of [111,343])for(let y of [34,114,193]){
 const flame=g.createRadialGradient(x,y,1,x,y,43+3*Math.sin(tick+x));flame.addColorStop(0,'#ffd963ce');flame.addColorStop(1,'#ff620000');g.fillStyle=flame;g.fillRect(x-48,y-48,96,96)
 for(let j=0;j<14;j++){let w=1+(j>>2);rect(x-w+Math.sin(j*.6+tick),y-13+j,w*2,1,j<5?'#ff6017':'#ffc02d');if(j>6)rect(x-1,y-13+j,2,1,'#fffebc')}
 }
 const cy=55+Math.round(Math.sin(tick*.23)*3)
 const halo=g.createRadialGradient(240,cy,1,240,cy,76);halo.addColorStop(0,c+'cd');halo.addColorStop(1,c+'00');g.fillStyle=halo;g.fillRect(160,cy-80,160,160)
 for(let j=-22;j<=22;j++){let a=1+Math.floor((22-Math.abs(j))*.54);rect(240-a,cy+j,a*2,1,c);rect(240-a,cy+j,Math.ceil(a*.56),1,'#fff6b8');rect(240,cy+j,a,1,'#1d103477')}
 for(let k=0;k<52;k++){let x=240+Math.sin(k*41+tick*.04)*68,y=114-((k*17+tick*2)%106);rect(x,y,k%3+1,2,k%2?c:'#fff8b6')}
}
const flecks=Array.from({length:160},()=>[rnd(51)-25,rnd(288),rnd(6)+1])
let tick=0,timer,visible=false
function paint(){
 tick++
 if(selected!==1){vaultPaint();return}
 g.drawImage(base,0,0)
 for(const [dx,y0,w] of flecks){const y=(y0+tick)%288;if(y<143||y>194)rect(bank(y)+dx,y,w,1,w>4?'#76c4c0':'#3e8b9a')}
 for(const x of [225,284,155,359]){
 const glow=g.createRadialGradient(x,120,1,x,120,32);glow.addColorStop(0,'#ff9b24b0');glow.addColorStop(1,'#ff8b1500');g.fillStyle=glow;g.fillRect(x-32,88,64,64)
 for(let i=0;i<13;i++){const a=1+Math.floor(i*.31);rect(x-a+Math.sin(i+tick),114+i,2*a,1,i<6?'#ff6022':'#ffb924');if(i>6)rect(x-1,114+i,3,1,'#fff78b')}
 for(let k=0;k<5;k++)rect(x+5*Math.sin(tick*.5+k),119-(tick+5*k)%25,1,1,'#ffdc62')
 }
}
function motion(){
 clearInterval(timer);const off=document.body.classList.contains('still')
 q('.scope28 img').src=off?'field27.png':'field27.gif'
 if(visible&&!off&&!document.hidden&&pic.hidden)timer=setInterval(paint,100)
}
drawNow=()=>{paint();alignChests()};drawNow();new IntersectionObserver(([e])=>{visible=e.isIntersecting;motion()}).observe(root)
new MutationObserver(motion).observe(document.body,{attributes:true,attributeFilter:['class']})
new MutationObserver(motion).observe(pic,{attributes:true,attributeFilter:['hidden']})
document.addEventListener('visibilitychange',motion)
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