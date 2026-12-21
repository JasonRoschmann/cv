;(()=>{
const slug=location.pathname.split('/').pop().split('.')[0].toLowerCase()
const cases={
duftkumpels:['#ffce87','Shopify · Verfügbarkeit','Wenn der Lieblingsduft fehlt','Ich habe Alternativen und eine Warteliste in den Shop eingebaut. Wechsle den Lagerstatus und prüfe, welche Entscheidung der Shop jetzt ermöglichen sollte.','Beispielansicht · keine Live-Bestände',[
['Auf Lager','dk42-4.webp','01 / Sofort erhältlich','In den Warenkorb','Der Duft ist verfügbar','Die Kaufaktion gehört direkt zur gewählten Variante. Nach der Auswahl sollte sofort erkennbar sein, welche Duftart im Warenkorb landet.'],
['Vergriffen','dk42-10.webp','02 / Warteliste','Bei Verfügbarkeit erinnern','Genau dieser Duft zählt','Wer auf einen bestimmten Duft wartet, braucht eine Benachrichtigung für die richtige Variante. Ohne bestätigten Liefertermin vermeide ich ein konkretes Datum.'],
['Alternative','dk42-5.webp','03 / Andere Düfte','Ähnliche Düfte prüfen','Die Duftfamilie zählt','Für die Alternative prüfe ich zuerst die gewünschte Anwendung. Ein alkoholhaltiges Spray wäre für jemanden, der alkoholfreies Öl sucht, selbst bei ähnlichen Duftnoten ungeeignet.']]],
atopicv:['#eac6a0','Shopify Liquid · Konzeption','Ein Serum, drei Bausteine','Für AtopicV habe ich zwölf Liquid-Abschnitte konzipiert. Diese Auswahl zeigt, welche Inhalte die Redaktion unabhängig voneinander pflegen könnte.','Layoutstudie · unveröffentlichter Entwurf',[
['Produkt','serum-cover.webp','01 / Hero','AtopicV Serum','Das Produkt erkennen','Der Flakon gibt sofort Orientierung. Ich würde das Motiv auf kleinen Bildschirmen am Etikett ausrichten und für das erste sichtbare Produktbild einen eigenen mobilen Ausschnitt hinterlegen.'],
['Rezeptur','serum-001.jpg','02 / Inhaltsstoffe','4 Wirkstoffkarten','Vergleichbare Informationen','Ein wiederholbarer Block pro Wirkstoff hält Name, Kurztext und Bild zusammen. Die Redaktion kann die Reihenfolge ändern, ohne die Zuordnung der Texte zu verlieren.'],
['Vormerkung','atopic.mp4','03 / Formular','Zum Start informieren','Eine klare Erwartung','Vor der Eingabe sollte klar sein, dass es um den Produktstart geht. Als Abnahmetest würde ich prüfen, ob eine erfolgreiche Vormerkung auch bei ausgeblendeter Bildschirmtastatur sichtbar bestätigt wird.']]],
pim:['#8de3c8','Produktdaten · Importprüfung','Was bedeutet ein leeres Feld?','Mein Pilot trennt den JSON-Vorschlag von der lesbaren Änderungsliste. Hier lässt sich an einem Beispiel prüfen, warum die Redaktion auch die Art der Änderung kennen muss.','Prüfbeispiel · keine Schreibzugriffe',[
['Feld fehlt','serum-cover.webp','01 / Kein Schlüssel','Name bleibt erhalten','Keine Änderung vorgeschlagen','Im Vorschlag fehlt der Schlüssel für den Produktnamen. Für einen Teilimport würde ich den vorhandenen Namen beibehalten, damit eine Mengenänderung keine anderen Angaben berührt.'],
['Leerer Text','serum-001.jpg','02 / Leere Zeichenfolge','Name = „“','Überschreiben stoppen','Ein vorhandener Schlüssel mit leerem Inhalt kann einen Namen löschen. Die Redaktion sollte diese Änderung separat sehen und die Quelldatei vor einem Import prüfen.'],
['Neuer Text','serum-cover.webp','03 / Änderung','Serum → AtopicV Serum','Differenz prüfen','Den alten und den neuen Namen nebeneinander lesen. Vor der Freigabe prüfen, ob die Bezeichnung zur Marke, Sprache und richtigen Produkt-ID gehört.']]],
seo:['#9ccfff','Suchanalyse · Rechenbeispiel','Kann die Klickrate täuschen?','Mein Cockpit bringt Suchdaten und Nutzungsdaten je Shop zusammen. Dieses Modell zeigt, wie ein veränderter Gerätemix die gesamte Klickrate verschiebt.','Fiktive Vergleichsdaten · je 10.000 Einblendungen',[
['Desktoplastig','','80 % Desktop · 20 % Mobil','4,4 % Klickrate','440 Klicks','Bei 8.000 Desktop-Einblendungen mit 5 % Klickrate kommen 400 Klicks zusammen. Die übrigen 2.000 mobilen Einblendungen liefern bei 2 % weitere 40.'],
['Ausgeglichen','','50 % Desktop · 50 % Mobil','3,5 % Klickrate','350 Klicks','Je 5.000 Einblendungen ergeben 250 Klicks am Desktop und 100 auf dem Handy. Beide Einzelraten bleiben gleich. Allein die Gewichtung verändert den Gesamtwert.'],
['Mobillastig','','20 % Desktop · 80 % Mobil','2,6 % Klickrate','260 Klicks','100 Klicks am Desktop und 160 auf dem Handy. Vor einer Änderung am Seitentitel würde ich die gleichen Suchanfragen je Gerät und Position vergleichen.']]]}
const el=document.querySelector('main>section')
if(!el||!cases[slug]||document.querySelector('#shop33'))return
const [color,kicker,title,intro,note,scenes]=cases[slug]
const box=document.createElement('div')
box.id='shop33'
box.style.setProperty('--tone',color)
box.innerHTML=`<style>
#shop33{display:grid;grid-template-columns:1.04fr 1fr;border:1px solid #ffffff27;background:linear-gradient(130deg,color-mix(in srgb,var(--tone) 9%,#101317),#101216 80%);margin:28px 0 42px;overflow:hidden;border-radius:20px;isolation:isolate;color:#f8f6ef;text-align:left;letter-spacing:normal}
#shop33 *{box-sizing:border-box}
#shop33 .stage{position:relative;min-width:0;min-height:320px;overflow:hidden;background:#17191e;isolation:isolate}
#shop33 .stage :is(img,video){position:absolute;inset:0;height:100%;width:100%;object-fit:cover;object-position:center;z-index:-3;border-radius:0;opacity:1}
#shop33 .stage:after{content:'';position:absolute;inset:0;z-index:-2;background:linear-gradient(#05070a66,transparent 30%,transparent 42%,#06090ccc 88%,#06090ce6)}
#shop33 .vignette{position:absolute;inset:6%;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;border:1px solid #fff4;padding:5%;border-radius:8px}
#shop33 .vignette small{color:#fff;font:650 11px/1.5 monospace;background:#0e1219dc;padding:6px 9px;border-radius:4px;letter-spacing:.03em}
#shop33 .vignette b{display:block;color:white;font:800 clamp(21px,2.4vw,36px)/1.1 Manrope,sans-serif;letter-spacing:-.04em;text-shadow:0 2px 6px #0005;text-wrap:balance}
#shop33 .content{padding:clamp(20px,2.4vw,42px);min-width:0}
#shop33 .tag{font:650 12px/1.4 monospace;color:var(--tone);letter-spacing:.035em;text-transform:uppercase}
#shop33 h3{margin:12px 0;font:800 clamp(24px,2.3vw,39px)/1.14 Manrope,sans-serif;letter-spacing:-.04em;text-wrap:balance}
#shop33 p{margin:0 0 16px;font:500 15px/1.6 Manrope,sans-serif;color:#d4d7dc;max-width:60ch}
#shop33 .tabs{display:flex;flex-wrap:wrap;gap:6px;margin:20px 0}
#shop33 button{cursor:pointer;flex:auto;background:#ffffff09;color:#fff;border:1px solid #ffffff35;padding:9px 10px;min-height:42px;font:700 13px/1.4 Manrope,sans-serif;border-radius:7px;justify-content:center}
#shop33 button:hover{border-color:var(--tone)}
#shop33 button[aria-pressed=true]{color:#11141b;background:var(--tone);border-color:var(--tone)}
#shop33 button:focus-visible{outline:2px solid white;outline-offset:2px}
#shop33 .answer{border-top:1px solid #fff2;padding-top:18px}
#shop33 .answer strong{font:750 19px/1.3 Manrope,sans-serif;color:var(--tone);display:block;margin-bottom:8px}
#shop33 .note{font:500 12px/1.5 Manrope,sans-serif;color:#b1bac8}
#shop33 .bars{display:flex;height:8px;margin-bottom:12px;background:#ffe4a0;border-radius:3px;overflow:hidden}
#shop33 .bars i{background:var(--tone)}
#shop33 .metric{width:100%}
@keyframes reveal33{from{opacity:.55;transform:translateY(6px)}}
@keyframes push33{from{transform:scale(1.055)}}
@media(prefers-reduced-motion:no-preference){body:not(.paused) #shop33 .answer>*,body:not(.paused) #shop33 .vignette b{animation:reveal33 .32s ease-out}body:not(.paused) #shop33 .stage img{animation:push33 2.6s cubic-bezier(.16,1,.3,1)}}
@media(max-width:1100px){#shop33{grid-template-columns:1fr}#shop33 .stage{min-height:0;aspect-ratio:2.1}#shop33 .content{padding:22px}}
@media(max-width:560px){#shop33 .stage{aspect-ratio:1.35}#shop33 .content{padding:16px}#shop33 button{font-size:12px;padding:8px}#shop33 .vignette b{font-size:22px}#shop33 .tabs{gap:4px}}
</style><div class="stage" aria-hidden="true"></div><div class="content"><div class="tag">${kicker}</div><h3>${title}</h3><p>${intro}</p><div class="tabs" role="group" aria-label="Beispiel auswählen"></div><div class="answer" aria-live="polite"></div><div class="note">${note}</div></div>`
const stage=box.querySelector('.stage'),tabs=box.querySelector('.tabs'),answer=box.querySelector('.answer')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let visible=false
function sync(){const v=stage.querySelector('video');if(!v)return;if(!visible||document.hidden||document.body.classList.contains('paused')||reduce.matches||navigator.connection?.saveData)v.pause();else v.play().catch(()=>{})}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(box)
window.addEventListener('jr-motion',sync);reduce.addEventListener('change',sync);document.addEventListener('visibilitychange',sync)
function select(i){
const [,src,over,caption,head,copy]=scenes[i]
for(const b of tabs.children)b.setAttribute('aria-pressed',String(b===tabs.children[i]))
stage.querySelector('video')?.pause()
const figures=[
'M104 95h24l21 92h110l20-67H135M180 210a10 10 0 1 1-20 0 10 10 0 1 1 20 0M255 210a10 10 0 1 1-20 0 10 10 0 1 1 20 0M181 87l16 16 35-40',
'M136 172h128l-17-24v-34a47 47 0 1 0-94 0v34zM187 190q13 28 26 0M119 120q-5-41 24-64M281 120q5-41-24-64',
'M95 124h160l-23-23m23 23-23 23M304 175H144l23-23m-23 23 23 23']
const media=!src? `<svg style="position:absolute;inset:0;width:100%;height:100%;z-index:-3;background:radial-gradient(ellipse at 50% 40%,${['#22483c','#51324b','#334563'][i]},#0a1119)" viewBox="0 0 400 360"><g fill="none" stroke="#ffda91" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${slug==='seo'?'<circle cx="200" cy="142" r="75" stroke="#476479" stroke-width="26"/><circle cx="200" cy="142" r="75" stroke-width="26" pathLength="100" stroke-linecap="butt" stroke-dasharray="'+[80,50,20][i]+' 100" transform="rotate(-90 200 142)"/>':'<path d="'+figures[i]+'"/>'}</g></svg>` :src.endsWith('mp4')?`<video muted playsinline loop preload="none" poster="serum-cover.webp" src="${src}"></video>`:`<img src="${src}" alt="" loading="eager">`
stage.innerHTML=media+`<div class="vignette"><small>${over}</small><div class="metric">${slug==='seo'?'<div class="bars"><i style="width:'+([80,50,20][i])+'%"></i></div>':''}<b>${caption}</b></div></div>`
answer.innerHTML=`<strong>${head}</strong><p>${copy}</p>`
sync()
}
scenes.forEach(([label],i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>select(i);tabs.append(b)})
const anchor=el.querySelector(slug==='duftkumpels'?'shop-journey':slug==='atopicv'?'.pair':'.caseSplit')
if(anchor)anchor.after(box);else el.append(box)
select(0)
})()