(()=>{
const host=document.querySelector('main > section'),pair=host?.querySelector('.pair')
if(!pair||document.getElementById('ai33'))return
const projects={
akquise:['#ffc689','pipeline','Akquise / Arbeitsprobe','Was darf in den Entwurf?',[
['Briefing','Malerbetrieb','Gesucht sind Aufträge für Stuckarbeiten im Altbau. Eine fest zugesagte Ausführungszeit steht im Beispielbriefing nirgends.','Aus dem Briefing','Stuckrestaurierung','Treppenhaus im Altbau'],
['Entwurf','Eine Behauptung zu viel','Die KI könnte aus der Leistung ein konkretes Angebot formulieren und dabei eine Frist erfinden. Der Satz klingt überzeugend. Das macht ihn riskant.','Ungeprüfter Text','„In nur drei Tagen restauriert.“','Zeitangabe ohne Beleg'],
['Prüfung','Das Versprechen entfernen','Ich würde die Leistung übernehmen und die Dauer offenlassen. Vor dem Versand müsste der Betrieb außerdem bestätigen, ob er ein Aufmaß anbietet.','Redaktion','Stuckarbeiten im Altbau','Aufmaß noch zu bestätigen'],
['Freigabe','Eine konkrete Rückfrage','Der Entwurf dient als Gesprächseinstieg. Erst die Antwort des Betriebs entscheidet, ob die Schaltfläche auf die Website gehört.','Gesprächsentwurf','„Soll ein Kunde direkt ein Aufmaß anfragen können?“','Kein automatischer Versand']]],
'knowledge-factory':['#c8affe','knowledge','Knowledge Factory / Duftpilot','Von der Frage zum Drehplan',[
['Frage','Die Anwendung verstehen','Eine Käuferin kennt Parfum nur als Spray. Vor dem ersten Duftöl möchte sie wissen, wie sie es aufträgt. Das ist die Aufgabe des Clips.','Käuferfrage','„Was mache ich mit dem ersten Tropfen?“','Zielgruppe · Erstkauf'],
['Quellen','Zwei Belege zusammenführen','Käuferfragen bestimmen den Einstieg. Produktmerkmale klären, welcher Applikator tatsächlich im Flakon steckt. Das Bildkonzept liefert die Kameraperspektive.','Dokumentauswahl','Käuferfragen + Produktmerkmale','Bildkonzept als Ergänzung'],
['Prüfung','Den Applikator prüfen','Eine Pipette im Bild führt in die Irre, wenn das gewählte Produkt einen Roller hat. Ohne bestätigte Variante bleibt die Nahaufnahme im Briefing offen.','Vor dem Dreh','Roller oder Pipette?','Produktvariante bestätigen'],
['Drehplan','Den Unterschied zeigen','Für diesen Beispielentwurf nehme ich eine bestätigte Pipette an. Beide Anwendungen werden mit derselben Perspektive gefilmt, damit der Handgriff im Mittelpunkt steht.','Shotlist · Entwurf','00–03 s   Tropfen am Glas','03–07 s   Öl und Spray   /   07–10 s   Vergleich öffnen']]],
jokersystems:['#ef99ee','joker','JokerSystems / MCP','Vom Suchauftrag zur Quelle',[
['Auftrag','Die Frage eingrenzen','Beispiel für einen Auftrag an Claude. Gesucht ist ein verständlicher Einstieg für jemanden, der gerade seinen ersten MCP-Server einrichtet.','Anfrage','„Wo finde ich im Magazin etwas zum MCP-Einstieg?“','Quelle · FlowKI-Magazin'],
['Werkzeug','Suche oder Übersicht?','Bei einer konkreten Frage starte ich mit der Suche. Für einen breiten Überblick kann Claude stattdessen Artikel auflisten oder die acht Themenbereiche erkunden.','Werkzeugwahl','Magazin durchsuchen','Suchbegriffe · MCP, Einstieg'],
['Prüfung','Den Volltext lesen','Ein Titel mit dem Kürzel MCP genügt noch nicht. Erst im Artikel zeigt sich, ob der Text tatsächlich die Einrichtung erklärt oder nur eine neue Integration vorstellt.','Auswahl prüfen','Artikel lesen','Enthält er eine konkrete Anleitung?'],
['Antwort','Die Antwort überprüfbar machen','Bei einem passenden Treffer sollte Claude die relevanten Schritte mit dem Artikellink zurückgeben. Für den hier gezeigten Fall ohne geprüften Treffer würde ich die Suche erweitern.','Beispiel ohne Treffer','„Soll ich auch nach Servereinrichtung suchen?“','Keine erfundene Artikelquelle']]]
}
const item=projects[location.pathname.split('/').pop().replace(/\.html$/,'')]
if(!item)return
const [color,art,tag,title,steps]=item
const box=document.createElement('div')
box.id='ai33'
box.style.setProperty('--tone',color)
box.innerHTML=`<style>
#ai33{container-type:inline-size;margin:36px 0;border-radius:20px;overflow:hidden;background:#101318;border:1px solid #ffffff25;font:500 15px/1.6 Manrope,sans-serif;color:#f6f7fc;isolation:isolate}
#ai33 *{box-sizing:border-box}
#ai33 .panelAI33{padding:clamp(16px,4cqw,42px);background:radial-gradient(ellipse at top right,color-mix(in srgb,var(--tone) 14%,transparent),transparent 65%)}
#ai33 small{font:600 12px/1.55 monospace;letter-spacing:.02em;color:var(--tone);display:block;text-transform:none}
#ai33 h3{margin:8px 0 24px;font:800 clamp(23px,4.2cqw,42px)/1.13 Manrope,sans-serif;letter-spacing:-.04em}
#ai33 .switchAI33{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-bottom:20px}
#ai33 button{cursor:pointer;background:#ffffff09;color:#e2e4ed;display:flex;align-items:center;gap:8px;padding:12px;border:1px solid #ffffff24;border-radius:9px;font:700 14px/1.4 Manrope,sans-serif;text-align:left;white-space:normal}
#ai33 button[aria-pressed=true]{background:var(--tone);border-color:transparent;color:#111419}
#ai33 button:hover,#ai33 button:focus-visible{outline:2px solid var(--tone);outline-offset:2px}
#ai33 button i{font:600 11px monospace;opacity:.8}
#ai33 .previewAI33{display:grid;grid-template-columns:1.04fr 1fr;gap:4%;align-items:center}
#ai33 .stageAI33{position:relative;min-height:320px;display:grid;align-items:end;border:1px solid #fff3;border-radius:13px;overflow:hidden;background:#12101b;isolation:isolate;padding:15px}
#ai33 .stageAI33>img,#ai33 .stageAI33>project-art{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover;z-index:-3}
#ai33 .stageAI33:before{content:'';position:absolute;inset:0;background:linear-gradient(transparent,#070a11a8);z-index:-2}
#ai33 .resultAI33{padding:18px;border:1px solid #ffffff35;background:#080b13eb;border-radius:10px}
#ai33 .resultAI33 b,#ai33 h4{display:block;font:800 clamp(18px,2.4cqw,26px)/1.25 Manrope,sans-serif;letter-spacing:-.025em;margin:8px 0;color:#fff}
#ai33 .resultAI33 span{font-size:13px;color:#d9d9e3}
#ai33 p{margin:10px 0 18px;font:500 16px/1.62 Manrope,sans-serif;color:#dde1ea}
#ai33 .trackAI33{height:4px;background:#ffffff20;border-radius:4px;margin:20px 0}
#ai33 .trackAI33 i{display:block;height:100%;background:var(--tone);transform-origin:left}
#ai33 .fineAI33{font:12px/1.55 Manrope,sans-serif;color:#bcc2cc;margin:18px 0 0}
#ai33 .controlsAI33{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
#ai33 .controlsAI33 button{padding:10px 13px}
#ai33 .controlsAI33 button:first-child{color:var(--tone)}
@keyframes ai33in{from{opacity:.55;transform:translateY(8px)}}
@keyframes ai33scan{from{transform:translateY(-8px)}to{transform:translateY(325px)}}
@media(prefers-reduced-motion:no-preference){
body:not(.paused) #ai33 .stageAI33:after{content:'';position:absolute;left:0;right:0;top:0;height:2px;box-shadow:0 0 13px var(--tone);background:var(--tone);opacity:.5;z-index:-1;animation:ai33scan 5s linear infinite}
body:not(.paused) #ai33 .resultAI33,body:not(.paused) #ai33 .explainAI33{animation:ai33in .32s ease-out}
body:not(.paused) #ai33 .trackAI33 i{transition:transform .35s ease}
}
@container(max-width:720px){#ai33 .previewAI33{grid-template-columns:1fr;gap:22px}#ai33 .switchAI33{grid-template-columns:1fr 1fr}#ai33 .stageAI33{min-height:255px;padding:9px}#ai33 button{padding:10px 6px;font-size:13px;gap:5px}}
@container(max-width:300px){#ai33 .switchAI33 button i{display:none}#ai33 button{font-size:12px}#ai33 .resultAI33{padding:10px}}
</style><div class="panelAI33"><small>${tag}</small><h3>${title}</h3>
<div class="switchAI33" role="group" aria-label="Schritt wählen">${steps.map(([label],i)=>`<button type="button"><i>0${i+1}</i>${label}</button>`).join('')}</div>
<div class="previewAI33"><div class="stageAI33">${art==='joker'?'<project-art aria-hidden="true" kind="joker"></project-art>':`<img alt="" loading="lazy" src="${art}.webp">`}<div class="paperAI33"></div></div>
<div><div class="copyAI33" aria-live="polite"></div><div class="trackAI33"><i></i></div><div class="controlsAI33"><button type="button" class="advanceAI33"></button></div></div></div>
<div class="fineAI33">Interaktives Beispiel mit vorbereiteten Texten · keine externe KI-Anfrage</div></div>`
const find=s=>box.querySelector(s),buttons=[...box.querySelectorAll('.switchAI33 button')]
let now=0
function show(i){
 now=i
 const [label,heading,detail,kind,result,note]=steps[i]
 buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
 find('.paperAI33').innerHTML=`<div class="resultAI33"><small>${kind}</small><b>${result}</b><span>${note}</span></div>`
 find('.copyAI33').innerHTML=`<div class="explainAI33"><small>0${i+1} / 04　${label}</small><h4>${heading}</h4><p>${detail}</p></div>`
 find('.trackAI33 i').style.transform='scaleX('+((i+1)/4)+')'
 find('.advanceAI33').textContent=i===3?'Von vorn ↺':steps[i+1][0]+' →'
}
buttons.forEach((btn,i)=>btn.onclick=()=>show(i))
find('.advanceAI33').onclick=()=>show((now+1)%4)
show(0)
pair.before(box)
})()