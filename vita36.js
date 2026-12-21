;(()=>{
const cv=document.querySelector('#werdegang')
const list=cv?.querySelector('.work25')
if(!list||list.dataset.enhanced)return
list.dataset.enhanced='36'
cv.querySelector('.profile25 p').textContent='Ich komme aus der Verkaufsberatung und dem B2B-Vertrieb. Heute entwickle ich Shopify-Shops und Werkzeuge, die Teams bei Produktpflege, Recherche und Kundenanfragen unterstützen.'
cv.querySelector('.roles34 h2').textContent='Meine Arbeit im Detail'
cv.querySelector('.roles34 small').textContent='PROJEKTE NACH SCHWERPUNKT'
const facts=[
 [
 ['Duftkumpels','Zwei Monate arbeitete ich intensiv an Design, Shopify, Meta und der Auffindbarkeit in Suchmaschinen und KI-Antworten. Innerhalb weniger Monate stieg der monatliche Onlineumsatz des Shops von 4.000–5.000 € auf 10.000–20.000 €. Danach übernahm ich einzelne Aufträge für neue Produkte, Kollektionen und Ankündigungen.','Shopify · SEO · GEO · AEO'],
 ['Vertrieb','Ich entwickelte eine Demo, die fehlende Belege vor der Freigabe markiert. Entferne die Bestätigung einer Leistung und prüfe, an welcher Stelle der Ablauf stoppt.','Firmenrecherche · Freigabe'],
 ['Kundenwebsites','Vom ersten Briefing bis zur Übergabe betreute ich über 100 Websites außerhalb von Shopify. In der Arbeitsprobe zeige ich, wie ich ein Angebot für Besucher verständlich aufbereite.','Webentwicklung · Beratung']
 ],
 [
 ['Kundenservice','Der Prototyp arbeitet mit festen Regeln und fiktiven Daten. Bei einer Erstattung bleibt die Entscheidung beim Team, auch wenn der Wareneingang bestätigt ist.','Regellogik · Prototyp'],
 ['Knowledge Factory','Ich verband Recherche und Kreativplanung. In der Wissenskarte lässt sich nachvollziehen, welche Dokumente für eine Frage relevant sind.','n8n · Supabase'],
 ['JokerSystems','Ich entwickelte einen MCP-Server und einen Funktionstest. Damit kann Claude passende Beiträge aus dem FlowKI-Magazin direkt abrufen.','MCP · Open Source']
 ],
 [
 ['Duftkumpels','Die Frage nach alkoholfreiem Parfum führt direkt vom Ratgeber zur passenden Kollektion. Ich pflege diese Beziehungen über Shopify-Metafelder.','Shopify · Metafelder'],
 ['AtopicV','Ich zerlegte die Produktseite in wiederverwendbare Abschnitte. So lassen sich vier Wirkstoffe einzeln erläutern und im mobilen Entwurf vergleichen.','Liquid · Mobile Commerce'],
 ['Produktdaten','Ich trennte den maschinenlesbaren Vorschlag von der lesbaren Änderungsliste. Das Team kann vor der Übernahme erkennen, welche Daten überschrieben würden.','JSON · Markdown']
 ]
]
const trigger=document.createElement('button')
trigger.type='button';trigger.id='toggle36';trigger.setAttribute('aria-controls','projects36')
list.id='projects36'
const desc=document.createElement('div')
desc.className='proof36';desc.innerHTML='<span>Was habe ich selbst umgesetzt?</span>'
desc.append(trigger);list.before(desc)
let detail=false
function render(){
 const focus=Number(list.dataset.track||0)
 list.querySelectorAll('a').forEach((a,i)=>{
  const [project,note,tools]=facts[focus][i]
  if(i===2&&focus){
   const color=focus===1?'#98edff':'#ffd597'
   const labels=focus===1?['Claude','MCP','FlowKI']:['JSON','Diff','Prüfung']
   const chart='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 180"><rect width="360" height="180" fill="#121d28"/><path d="M56 90H304" stroke="'+color+'" stroke-width="2" stroke-dasharray="4 5"/>'+labels.map((t,n)=>'<g transform="translate('+(56+n*124)+' 90)"><circle r="41" fill="#233344" stroke="'+color+'"/><text fill="'+color+'" font-family="sans-serif" font-weight="bold" font-size="16" text-anchor="middle" y="6">'+t+'</text></g>').join('')+'</svg>'
   a.querySelector('img').src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(chart)
  }
  let layer=a.querySelector('.notes36')
  if(!layer){
   layer=document.createElement('div');layer.className='notes36'
   layer.innerHTML='<small></small><div></div><em></em><b>Projekt öffnen ↗</b>'
   a.append(layer)
  }
  layer.children[0].textContent=project
  layer.children[1].textContent=note
  layer.children[2].textContent=tools
  layer.hidden=!detail
 })
 list.classList.toggle('details36',detail)
 trigger.setAttribute('aria-pressed',String(detail))
 trigger.textContent=detail?'Zur Kurzansicht ↑':'Eigenen Beitrag zeigen ↓'
}
trigger.onclick=()=>{detail=!detail;render()}
new MutationObserver(render).observe(list,{childList:true})
render()
})()
;(()=>{
const list=document.querySelector('#werdegang .work25')
if(!list)return
const d=document.createElement('dialog')
d.id='zoom36';d.innerHTML='<button type="button">Schließen ×</button><img alt="">'
document.body.append(d);d.onclick=()=>d.close()
const add=()=>list.querySelectorAll('a').forEach(a=>{
const img=a.querySelector('img')
if(!img||a.querySelector('.zoom36'))return
const b=document.createElement('button');b.type='button';b.className='zoom36';b.textContent='⤢'
b.setAttribute('aria-label',a.querySelector('b').textContent+' vergrößern')
b.onclick=e=>{e.preventDefault();e.stopPropagation();const source=img.getAttribute('src')
const large={'shop.gif':'dk-hamburg.webp','hamburg.webp':'dk-hamburg.webp','serum-cover.webp':'serum-desktop.webp'}
const asset=large[source]||source
d.style.width=asset.startsWith('data:')||asset.endsWith('.svg')||large[source]?'min(96vw,1080px)':'min(96vw,'+(img.naturalWidth+24)+'px)'
d.lastChild.src=asset;d.setAttribute('aria-label',a.querySelector('b').textContent);d.showModal()}
a.append(b)
})
add();new MutationObserver(add).observe(list,{childList:true})
})()
