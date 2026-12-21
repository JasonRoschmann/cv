(()=>{
const list=document.querySelector('.work25')
if(list){
 const base=[...list.children],buttons=document.querySelectorAll('.roles34 button')
 const tracks=[[],[
 ['index.html#automation33','service37.svg','service-motion37.svg','Kundenservice · Regeldemo','3 Anfragetypen','Versand, Produktfragen und Erstattungen einordnen'],
 ['knowledge-factory.html','knowledge38.svg','knowledge-live38.svg','Marketing · Pilot','5 Videokonzepte','Eine Recherche in ein prüfbares Briefing übersetzen'],
 ['jokersystems.html','club-icon.webp','','Wissensmanagement','4 MCP-Werkzeuge','Das FlowKI-Magazin direkt in Claude durchsuchen']
 ],[
 ['duftkumpels.html','showcase/duftreise.webp','','Kaufberatung','128 Ratgeber','60 Düfte über Shopify-Metafelder verbinden'],
 ['atopicv.html','serum-cover.webp','','Theme-Entwurf','12 Abschnitte','Wiederverwendbare Komponenten mit Liquid entwickeln'],
 ['pim.html','serum-001.jpg','','Produktdaten · Pilot','Import prüfen','Änderungen vor der Übernahme im Vergleich sehen']
 ]]
 let active=0
 function sync(){
 if(!active)return
 for(const img of list.querySelectorAll('img[data-gif]')){
 const play=!document.hidden&&!document.body.classList.contains('paused')&&!navigator.connection?.saveData&&!matchMedia('(prefers-reduced-motion:reduce)').matches
 const src=play?img.dataset.gif:img.dataset.poster
 if(img.getAttribute('src')!==src)img.src=src
 }}
 buttons.forEach((b,i)=>b.onclick=()=>{
 active=i
 buttons.forEach((node,n)=>node.setAttribute('aria-pressed',String(n===i)))
 list.dataset.track=i
 if(!i){list.replaceChildren(...base);return}
 list.replaceChildren(...tracks[i].map(([href,poster,gif,topic,value,line])=>{
 const a=document.createElement('a');a.href=href
 a.innerHTML='<img loading="lazy" alt="" src="'+poster+'"><b>'+topic+'</b><strong>'+value+'</strong><span>'+line+' ↗</span>'
 if(gif){a.firstChild.dataset.gif=gif;a.firstChild.dataset.poster=poster}
 return a
 }))
 sync()
 })
 window.addEventListener('jr-motion',sync);document.addEventListener('visibilitychange',sync)
}
document.querySelectorAll('.record34 a').forEach(a=>a.onclick=()=>{
 document.querySelectorAll('#entries14 button')[Number(a.dataset.test)]?.click()
})
})()