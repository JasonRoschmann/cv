;(()=>{
const panel=document.getElementById('report14'),menu=document.getElementById('entries14')
if(!panel||!menu)return
const steps=[
['93.961','erreichbare Felder','6 Ebenen','15 mögliche Verstecke','13 von 14 Platzierungen zurückgenommen','Gewölbe'],
['6.333','interaktive Objekte','3 Städte','10 Hebel dokumentiert','Eine Schaltfolge mit vier Hebeln','Schalter'],
['11','Dialogkorrekturen','9 NPCs','4 Prüfkriterien','Schlüsselwort und Antwort zusammen geprüft','Dialoge'],
['10','Beutetabellen','Drache','Life Crystal gefunden','Ein Fund bestätigt den Eintrag, nicht die Häufigkeit.','Beute'],
['+100','Ehrenpunkte','131 → 231','Exemplar → Legend','Rangwechsel nach Freischaltung des Outfits','Ehre'],
['2','Übertragungsrichtungen','99 Dateien','76 API-Methoden','OTClient → TFS → OTClient','Nachricht']
]
const buttons=[...menu.children]
const visual=document.createElement('div')
visual.className='scan35'
const pager=document.createElement('div')
pager.className='pager35'
pager.innerHTML='<button type="button" aria-label="Vorheriger Bericht">◀ Zurück</button><span></span><button type="button" aria-label="Nächster Bericht">Weiter ▶</button>'
panel.after(pager)
let current=0
function redraw(i){
 current=i
 const [value,label,a,b,note]=steps[i]
 const blocks=[]
 function rect(x,y,w,h,fill='#80dcce'){
 blocks.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" style="--d:'+Math.min(blocks.length*25,620)+'ms"/>')
 }
 const high='#f7c879',blue='#6dbbe6',iron='#495b69'
 if(i===0){
 for(let k=0;k<14;k++)rect(5+(k%7)*13,7+Math.floor(k/7)*18,10,14,k===13?high:'#c85c48')
 }else if(i===1){
 for(let k=0;k<10;k++){const x=k*9+4;rect(x,10,6,25,iron);rect(x-1,k<4?7:29,8,7,k<4?high:blue)}
 }else if(i===2){
 for(let n=0;n<3;n++)for(let m=0;m<3;m++){const x=8+n*30,y=3+m*13;rect(x,y,21,8,m===1?blue:high);rect(x+4,y+8,4,2,m===1?blue:high);rect(x+3,y+3,14,2,'#273445')}
 }else if(i===3){
 for(let n=0;n<10;n++){const x=4+(n%5)*18,y=3+Math.floor(n/5)*19;rect(x,y,16,16,iron);rect(x+1,y+1,14,14,'#121722');if(n===4)for(let k=0;k<7;k++)rect(x+7-k,y+2+k,2+k*2,2,k<3?'#fff5ce':high)}
 }else if(i===4){
 rect(4,7,88,10,iron);rect(4,7,50,10,blue);rect(4,25,88,10,high)
 }else{
 rect(3,5,14,32,iron);rect(79,5,14,32,iron)
 for(let n=0;n<8;n++){rect(20+n*7,11,5,4,blue);rect(69-n*7,27,5,4,high)}
 rect(69,8,3,10,blue);rect(20,24,3,10,high)
 }
 visual.innerHTML='<div class="read35"><strong>'+value+'</strong><span>'+label+'</span></div><svg aria-hidden="true" viewBox="0 0 96 42" shape-rendering="crispEdges">'+blocks.join('')+'</svg><div class="aux35"><strong>'+a+'</strong><span>'+b+'</span></div><div class="note35">'+note+'</div>'
 panel.prepend(visual)
 pager.querySelector('span').textContent='0'+(i+1)+' / 06'
}
buttons.forEach((b,i)=>{b.addEventListener('click',()=>redraw(i));const icon=document.createElement('i');icon.style.setProperty('--pos35',[40,0,20,60,100,80][i]+'%');icon.setAttribute('aria-hidden','true');b.prepend(icon)})
redraw(Math.max(0,buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true')))
function jump(n){
 buttons[(current+n+buttons.length)%buttons.length].click()
 panel.scrollIntoView({block:'start',behavior:'instant'})
}
pager.firstElementChild.onclick=()=>jump(-1)
pager.lastElementChild.onclick=()=>jump(1)
})()