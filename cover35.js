(()=>{
const hero=document.querySelector('#cover35'),q=s=>hero.querySelector(s)
const carousel=q('#scene'),slides=[...hero.querySelectorAll('.feature')]
const lines=[
 ['01','Kaufberatung','128 Ratgeber','60 Düfte','Shopify-Metafelder verbinden die Frage mit dem Produkt.'],
 ['02','KI im Vertrieb','3 Branchen','1 Freigabe','Fehlt ein Beleg, bleibt der Entwurf in Prüfung.'],
 ['03','Recherche','1 Briefing','5 Konzepte','Quellen vergleichen, Aussagen prüfen und Filmideen planen.'],
 ['04','Shopify Liquid','4 Wirkstoffe','12 Abschnitte','Ein mobiler Entwurf mit wiederverwendbaren Bausteinen.'],
 ['05','FlowKI Studio','1 Clip','3 Varianten','Schnitt, Feedback und Freigabe in einer Vorschau.'],
 ['06','FlowKI Club','KI-Projekte','Discord','Eigene Arbeit zeigen und Feedback aus der Community holen.']
]
let old=-1
const card=q('.process35')
card.className='process35'
const front=q('#scene video')
front.addEventListener('playing',()=>{
 const show=()=>front.classList.add('running35')
 if(!front.requestVideoFrameCallback){setTimeout(show,260);return}
 let last=0,stable=0
 function waitForFrames(t,meta){
  stable=last&&t-last<90?stable+1:0;last=t
  if(stable>=3||meta.mediaTime>1)show()
  else front.requestVideoFrameCallback(waitForFrames)
 }
 front.requestVideoFrameCallback(waitForFrames)
},{once:true})
function update(){
 const i=slides.findIndex(a=>!a.hidden)
 if(i<0||i===old)return
 old=i
 const [n,label,input,outcome,note]=lines[i];hero.style.setProperty('--beam',['#e9b367','#8effd9','#aa89ff','#83c5ff','#b3a5ff','#42eadd'][i])
 hero.dataset.case=i
 card.innerHTML='<small>'+n+'　/　'+label+'</small><div><b>'+input+'</b><i aria-hidden="true"></i><b>'+outcome+'</b></div><p>'+note+'</p>'
 card.style.setProperty('--tone',['#ffc58a','#89f2cb','#ccaeff','#c6eeff','#dfff62','#bfc9ff'][i])
}
new MutationObserver(update).observe(carousel,{attributes:true,subtree:true,attributeFilter:['hidden']});update()
const nav=document.createElement('div')
nav.className='focus35';nav.setAttribute('role','group');nav.setAttribute('aria-label','Direkt zur Arbeitsprobe')
const group=document.querySelector('.business33')
for(const [i,name] of ['Service','Marketing','Produktdaten','Vertrieb','Wissen'].entries()){
 const b=document.createElement('button')
 b.textContent=name
 b.onclick=()=>{if(document.body.classList.contains("drawer"))document.querySelector("#menuToggle").click();const btn=group.querySelectorAll('.jobs33 button')[i];btn.click();btn.focus({preventScroll:true});group.scrollIntoView({block:'start'})}
 nav.append(b)
}
document.addEventListener("DOMContentLoaded",()=>{const start=document.querySelector('.chapters25')
if(start){const title=document.createElement('strong');title.textContent='KI-Demos';nav.prepend(title);start.append(nav)}})
})()