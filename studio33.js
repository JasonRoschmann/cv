(()=>{
const samples=[
[
['Welche Frage führt zum Produkt?','„Alkoholfrei“ ist eine Voraussetzung. Der Ratgeber erklärt, wie sich ein Attar auftragen lässt, und führt von der Frage zur passenden Kollektion.','DUFTKUMPELS','„Welches Parfum ist alkoholfrei?“','Ratgeber lesen →','dk42-1.webp'],
['128 Ratgeber, 60 Düfte','Über Shopify-Metafelder habe ich Ratgeber und Produkte verknüpft. So kann die Redaktion Zuordnungen direkt im Shop pflegen, ohne Links im Theme umzuschreiben.','SHOPIFY / METAFELDER','Attar zum Auftupfen','Passende Düfte →','showcase/duftreise.webp'],
['Vom Handy zum Laptop','Wer unterwegs einen Duft auswählt, soll am Laptop weiterkaufen können. In meiner Demo kannst du das Gerät wechseln und prüfen, ob die Auswahl erhalten bleibt.','WARENKORB','Deine Auswahl bleibt erhalten','Am Laptop fortsetzen →','dk42-24.webp']
],[
['Welche Leistung ist belegt?','Im Beispiel bietet ein Malerbetrieb Stuckrestaurierung an. Ich trenne die bestätigte Leistung von offenen Fragen, bevor die KI einen Text entwirft.','01　 RECHERCHE','Stuckrestaurierung','Quelle prüfen'],
['Ein konkreter Gesprächseinstieg','Aus der Leistung entsteht eine erste Seitenstruktur mit einer passenden Anfrage. Der Betrieb kann am konkreten Entwurf erklären, welche Angaben ihm für das Aufmaß fehlen.','02　 ENTWURF','Aufmaß für Stuckarbeiten','Vorschlag ansehen'],
['Was stoppt die Automation?','Fehlt der Beleg für die Leistung, stoppt die Freigabe. Die Demo zeigt, an welcher Stelle ein Mensch nachfragen muss. Sie verschickt keine Nachrichten.','03　 PRÜFUNG','Leistung bestätigt?','Ohne Beleg → Rückfrage']
]]
const root=document.querySelector('.workshop33'),canvas=root.querySelector('canvas'),g=canvas.getContext('2d')
let stage=0,frame=0,seen=false,t=0,last=0
function paint(){
 const col=['#7affd9','#a59fff','#ffc47c'][stage]
 g.clearRect(0,0,840,490)
 for(let row=0;row<32;row++){
  g.beginPath()
  for(let x=0;x<=842;x+=5){
   const y=245+(row-15.5)*(8+4*Math.sin(x/110+t*.3))+Math.sin(x*.009+row*.081+t*.55)*92+Math.cos(x*.016+t)*24
   g.lineTo(x,y)
  }
  g.strokeStyle=col;g.globalAlpha=.12+.14*Math.sin(row*.1);g.lineWidth=1.5;g.stroke()
  const x=(t*86+row*239)%840,y=245+(row-15.5)*(8+4*Math.sin(x/110+t*.3))+Math.sin(x*.009+row*.081+t*.55)*92+Math.cos(x*.016+t)*24
  g.globalAlpha=.95;g.fillStyle=col;g.beginPath();g.arc(x,y,row%4===0?4:2,0,Math.PI*2);g.fill()
 }
 g.globalAlpha=1
}
function loop(n){if(n-last>33){t+=.036;paint();last=n}frame=requestAnimationFrame(loop)}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function sync(){cancelAnimationFrame(frame);paint();if(seen&&!document.hidden&&!document.body.classList.contains('paused')&&!reduced.matches)frame=requestAnimationFrame(loop)}
new IntersectionObserver(([e])=>{seen=e.isIntersecting;sync()}).observe(canvas)
document.addEventListener('visibilitychange',sync);window.addEventListener('jr-motion',sync);reduced.addEventListener('change',sync)
root.querySelectorAll('.case33').forEach((el,k)=>{
 const buttons=el.querySelectorAll('button'),card=el.querySelector('.phone33,.run33')
 buttons.forEach((b,i)=>b.onclick=()=>{
 const [title,text,label,line,action,src]=samples[k][i]
 buttons.forEach((node,n)=>node.setAttribute('aria-pressed',String(i===n)))
 const copy=el.querySelector('.copy33');copy.innerHTML='<strong>'+title+'</strong><p>'+text+'</p>'
 card.querySelector('span').textContent=label;card.querySelector('strong').textContent=line;card.querySelector('em').textContent=action
 if(!k){el.dataset.step43=i;const img=el.querySelector('img');img.src=src;img.alt=['Duftkumpels · Ratgeber für alkoholfreies Parfum','Shopansicht der Duftreise','Ausgewählter Duft mit schwarzem DK-Siegel'][i]}else{stage=i;paint()}
 if(!reduced.matches&&!document.body.classList.contains('paused'))card.animate([{opacity:.55,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'ease-out'})
 })
 buttons[0].click()
})
})()
;(()=>{
const original=[
['Eigene Entwicklung · Vertriebsdemo','Welchen Betrieb rufe ich zuerst an?','Ich bündele Recherche und Website-Prüfung in einem Firmenprofil. Feste Regeln gewichten die Signale. Die KI bereitet den Gesprächseinstieg vor. Eine fehlende Angabe bleibt offen.','Im Vertrieb würde ich die Vorbereitungszeit je qualifiziertem Gespräch messen.','akquise','Vertriebsdemo testen','Vertrieb / Beispielbetrieb',['Profil','Prüfung','Entwurf'],['Mobile Ansicht unbekannt','Noch keine Schwäche belegt. Zuerst die Website prüfen.','Prüfergebnis ergänzen'],['Kontaktformular mobil defekt','Gesprächsvorschlag vorbereiten und den Befund vorab bestätigen.','Befund zurücksetzen']],
['Shopify · Pilot für AtopicV','Welche Änderungen landen im Shop?','Mein Produktdaten-Assistent legt den Importvorschlag als JSON ab und zeigt die Unterschiede als lesbaren Vergleich. So erkennt das Team vor der Freigabe, welche Felder sich ändern.','Für den Pilot zählt, wie viele fehlerhafte Änderungen vor dem Import auffallen.','pim','Importprüfung öffnen','Produktdaten / Beispielartikel',['Katalog','Vorschlag','Freigabe'],['Produktname → leer','Stopp. Der Import würde den sichtbaren Artikelnamen entfernen.','Namen beibehalten'],['Produktname → unverändert','Der Name bleibt erhalten. Das Team kann die übrigen Felder prüfen.','Leeres Feld testen']],
['JokerSystems · Open Source','Wie findet mein Team die richtige Quelle?','Für das FlowKI-Magazin habe ich vier Werkzeuge über MCP angebunden. Claude kann damit gezielt nach Artikeln suchen. Dasselbe Prinzip lässt sich auf freigegebene interne Dokumente übertragen.','Für einen Einsatz im Unternehmen würde ich mit echten Teamfragen prüfen, ob die richtige Quelle gefunden wird.','jokersystems','MCP-Projekt ansehen','Wissenssuche / Beispielanfrage',['Frage','Suche','Quelle'],['„Was gibt es zu KI?“','Zu breit. Erst den Anwendungsfall eingrenzen.','Frage präzisieren'],['„Wie prüfen wir KI-Texte vor der Freigabe?“','Gezielt nach Freigabeprozessen suchen und den Originalbeitrag prüfen.','Frage zurücksetzen']]
]
const cases=[
['Neuer Prototyp · Kundenservice','Welche Anfrage braucht einen Menschen?','Bei einer Versandfrage braucht das Team den letzten Paketstatus. Bei einer Erstattung braucht es eine Entscheidung. Diese Regeldemo zeigt, welche Daten vor einem Antwortentwurf vorliegen müssen.','Wähle eine Anfrage und ändere die Datenlage. Beobachte, wann der Vorgang an das Team geht.','duftkumpels','Zur Kaufberatung im Shop','Support / Beispielshop',['Anfrage','Daten','Antwort']],
['Interner Pilot · Knowledge Factory','Wie wird aus Recherche ein Kampagnenbriefing?','Ich verbinde Recherche, Angebotsplanung und Kreativbriefing. Im Pilot entstanden fünf Videokonzepte. Die Wissenskarte zeigt, welche Dokumente für eine Frage relevant sind.','Im Marketing würde ich die Zeit bis zum freigegebenen Briefing und die Korrekturschleifen vergleichen.','knowledge-factory','Wissenskarte öffnen','Marketing / Beispielbriefing',['Recherche','Beleg','Briefing'],['„Das meistverkaufte Produkt“','Ohne Absatzdaten bleibt die Aussage unbelegt.','Aussage ändern'],['Anwendung im Alltag zeigen','Eine konkrete Anwendung lässt sich im Film zeigen, ohne einen Verkaufsrang zu behaupten.','Ursprungstext ↺']],
original[1],original[0],original[2]]
const service=[
[['Paketstatus fehlt','An das Serviceteam übergeben. Ohne Trackingdaten bleibt der Liefertermin offen.','Paketstatus hinzufügen'],['Paket unterwegs · Scan um 09:14','Antwortentwurf „Ihr Paket wurde heute um 09:14 Uhr im Paketzentrum erfasst. Ein Zustelltermin liegt noch nicht vor.“','Tracking entfernen']],
[['Zutaten fehlen','An die Produktredaktion übergeben. Aus der Bezeichnung Duftöl allein folgt keine Aussage zum Alkoholgehalt.','Herstellerangabe prüfen'],['Hersteller bestätigt alkoholfrei','Antwortentwurf „Ja, laut Hersteller ist dieses Duftöl alkoholfrei. Sie können es direkt auftupfen.“','Beleg entfernen']],
[['Erstattung angefragt','Der Vorgang geht an einen Menschen. Die Demo löst keine Zahlung aus.','Retoure prüfen'],['Retoure eingetroffen','Weiterhin manuelle Freigabe. Der Wareneingang allein bestätigt weder Erstattungsbetrag noch Zahlungsweg.','Eingang entfernen']]
]
const root=document.querySelector('.business33'),q=s=>root.querySelector(s),btns=root.querySelectorAll('.jobs33 button')
btns.forEach((b,i)=>b.onclick=()=>{
 btns.forEach((t,n)=>t.setAttribute('aria-pressed',String(i===n)))
 const [tag,title,body,measure,path,cta,head,steps,...states]=cases[i]
 root.dataset.kind=i;q(".support33").hidden=i!==0
 q('.bizcopy33').innerHTML='<small>'+tag+'</small><h3>'+title+'</h3><p>'+body+'</p><p class="metric33">'+measure+'</p><a href="'+path+'.html">'+cta+' ↗</a>'
 q('.bar33 span').textContent=head
 q('.path33').innerHTML=steps.map((t,n)=>'<span><b>0'+(n+1)+'</b>'+t+'</span>').join('')
 const toggle=q('.flip33')
 let k=0
 function render(){
 const [a,c,d]=(i===0?service[q('#request33').selectedIndex]:states)[k]
 q('.result33').setAttribute('aria-live','polite');q('.result33').innerHTML='<strong>'+a+'</strong><p>'+c+'</p>'
 toggle.textContent=d+(k?' ↺':' →')
 root.dataset.ready=k
 }
 q("#request33").onchange=()=>{k=0;render()};toggle.onclick=()=>{k=1-k;render()};render()
})
btns[0].click()
})();