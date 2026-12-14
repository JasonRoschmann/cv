(()=>{
const el=id=>document.getElementById(id), log=el('chatlog');
const topics=[
['Remote-Team','remote|homeoffice|asynchron|zusammenarbeit|kommunikation|teamarbeit|discord|übergabe|home office','Bei Flowki Studio kläre ich die Anforderung über Discord. Im GitHub-Pull-Request beschreibe ich den Fehler, die Änderung und wie das Team sie nachprüfen kann. So kann jemand die Arbeit auch zeitversetzt prüfen.','zuerich','Übergabe ansehen'],
['Erste 30 Tage','einarbeitung|einstieg|30 tage|ersten monat|onboarding','Mein Vorschlag für den ersten Monat: Zuerst begleite ich einen Arbeitsablauf und kläre mit dem Team das Ziel. Dann setze ich eine kleine Änderung mit Test um. Zum Abschluss zeige ich das Ergebnis, dokumentiere offene Punkte und übergebe die Prüfung an ein Teammitglied.','weg-entwicklung','Bisherige Praxis'],
['Shopify','shopify|liquid|graphQL|e-commerce|ecommerce|klaviyo','Ich arbeite mit Liquid und der Shopify Admin GraphQL API. Bei Duftkumpels habe ich für 56 von 60 Produkten die Empfehlungen überarbeitet und ihre Lieferbarkeit geprüft.','fa-handel','Shopify im Detail'],
['SEO','seo|search console|indexierung|suchmaschinenoptimierung','Ich prüfte 700 URLs und wertete Suchanfragen auf Deutsch, Englisch und Französisch aus. Bei 19 doppelten Beiträgen habe ich die bevorzugte URL per Canonical-Tag angegeben.','fa-seo','SEO im Detail'],
['Google Ads','google ads|sea|performance max|roas|werbebudget|paid search','Ich habe die Nachfrage im Keyword-Planer geprüft und Search und Shopping geplant. Der Plan umfasst sechs Kaufbegriffe und Produktgruppen nach Duftfamilie. Für die operative Budgetsteuerung und den ROAS liegt kein Leistungsnachweis vor.','fa-seo','Kampagnenplanung'],
['GEO / AEO','geo|aeo|ki-suche|ai search','Ich habe zehn Käuferfragen mit den Shopinhalten abgeglichen und Lücken dokumentiert. Eine Veränderung der KI-Zitate wurde nicht separat gemessen.','fa-seo','Suchstrategie'],
['Automatisierung','python|automatisierung|automation|workflow|workflows','Beim Import von Übersetzungen prüfe ich mit Python die HTML-Struktur vor dem Schreiben in Shopify. So lassen sich fehlerhafte Einträge vor der Übernahme erkennen.','fa-automation','Automatisierung im Detail'],
['Qualitätssicherung','playwright|vitest|qualitätssicherung|qa|tests|testing','Ich nutze Playwright für Oberflächentests und Vitest für Anwendungslogik. Beim Discord-Bot teste ich auch, was passiert, wenn kein Artikel zur Frage passt.','fa-web','Tests und Entwicklung'],
['Entwicklung im Team','github|git|pull request|pull requests|next.js|fastapi|celery|typescript','Bei Flowki Studio verbinde ich die Oberfläche in Next.js mit FastAPI. Ein Beispiel ist die erneute Statusmeldung nach der Videoverarbeitung mit Celery.','weg-entwicklung','Beiträge im Team'],
['KI & Community','ki|ai|mcp|flowki club|community|chatbot','Als Mitgründer des FlowKI Clubs moderiere ich Treffen. Für unseren Discord-Bot habe ich die Suche nach passenden Quellen im Clubmagazin eingebunden.','weg-community','Club und Bot'],
['B2B-Vertrieb','vertrieb|b2b|sales|kundenberatung','Vier Jahre lang habe ich im B2B-Außendienst den Bedarf von Unternehmen ermittelt, Angebote erklärt und Verträge verhandelt.','weg-vertrieb','Vertriebserfahrung'],
['Sprachen','sprachen|englisch|english|deutsch|polnisch|b2|c1|c2','Deutsch ist meine Muttersprache. Mein Englisch liegt bei B1, ich arbeite auf B2 hin. Polnisch spreche ich mündlich.','zuerich','Rahmenbedingungen'],
['Start & Arbeitsort','verfügbar|start|beginn|wann|umzug|standort|wohnort|zürich|hamburg|verfügbarkeit|ab wann','Mein Starttermin ist nach Absprache. Ich suche eine Remote-Stelle von Hamburg aus. Für eine passende Stelle in Zürich kommt ein Umzug infrage.','zuerich','Rahmenbedingungen']
];
const clean=t=>' '+t.toLowerCase().replace(/[^a-zäöüß0-9.]+/g,' ').replace(/\.(?![a-z])/g,' ').replace(/ +/g,' ').trim()+' ';
function find(t){const s=clean(t);return topics.map(r=>[r,r[1].toLowerCase().split('|').reduce((n,k)=>n+(s.includes(' '+k+' ')?k.length:0),0)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
function node(tag,text){const n=document.createElement(tag);n.textContent=text;return n}
function proof(row){const a=node('a',row[4]+' ↗');a.href='#'+row[3];a.dataset.sprung='';return a}
function msg(t,me=false,row){const n=node('div','');n.className='msg '+(me?'me':'bot');const name=node('div',me?'Ihre Frage':'Jason');name.className='who';n.append(name,node('div',t));if(row)n.append(proof(row));log.append(n);log.scrollTop=n.offsetTop-8}
function ask(t,row){
 msg(t,true);
 const exact=window.jasonQuestions.find(x=>x.q.toLowerCase()===t.toLowerCase());
 const match=row||(/ab wann|starttermin|verfügbar/i.test(t)?topics[12]:find(t)[0]), old=exact||window.jasonQuestions.find(x=>x.k.some(k=>k.length>3&&clean(t).includes(clean(k))));
 if(row)msg(row[2],false,row);
 else if(exact&&!exact.q.includes('Remote-Team'))msg(exact.a,false,match);
 else if(match)msg(match[2],false,match);
 else msg(old?old.a:'Dazu habe ich keine vorbereitete Antwort. Über den Link unten können Sie mich direkt fragen.')
}
msg('Was möchten Sie über meine Arbeit wissen? Wählen Sie ein Thema oder geben Sie eine Frage ein.');
for(const [i,t] of [[0,'Remote-Team'],[1,'Erste 30 Tage'],[2,'Shopify'],[4,'Google Ads'],[12,'Start & Ort'],[11,'Sprachen']]){
 const b=node('button',t);b.className='qchip';b.onclick=()=>ask(t,topics[i]);el('qchips').append(b)
}
el('askform').onsubmit=e=>{e.preventDefault();const input=el('chatinput');if(input.value.trim())ask(input.value.trim());input.value=''};
function mode(job){
 for(const id of ['chatlog','qchips','askform'])el(id).hidden=job;
 el('jobpanel').hidden=!job;el('faqmode').setAttribute('aria-pressed',String(!job));el('jobmode').setAttribute('aria-pressed',String(job))
}
el('faqmode').onclick=()=>mode(false);el('jobmode').onclick=()=>mode(true);
document.querySelector('.profile-actions [href="#chat"]').addEventListener('click',()=>mode(true));
document.querySelector('.handoff [href="#chat"]').addEventListener('click',()=>mode(false));
const box=el('jobtext'),out=el('matches');
function compare(){
 const rows=find(box.value).sort((a,b)=>topics.indexOf(a)-topics.indexOf(b));out.replaceChildren(node('p',rows.length?rows.length+(rows.length===1?' Thema im Profil gefunden':' Themen im Profil gefunden'):box.value.trim()?'Kein bekanntes Stichwort gefunden. Fragen Sie mich gerne direkt.':'Bitte Anforderungen eingeben.'));
 const nav=node('div','');nav.className='hitlist';out.append(nav);
 for(const r of rows){const a=node('article','');a.tabIndex=-1;
 const b=node('button',r[0]==='Sprachen'&&/\b(b2|c1|c2)\b/i.test(box.value)?'Englisch · aktuell B1':r[0]);b.type='button';
 b.onclick=()=>{a.focus({preventScroll:true});a.scrollIntoView({block:'nearest'})};nav.append(b);a.append(node('h3',r[0]),node('p',r[2]),proof(r));out.append(a)}
}
el('matchjob').onclick=compare;box.oninput=()=>out.replaceChildren();
el('samplejob').onclick=()=>{box.value='Junior Shopify-Entwicklung · Remote · Python · GitHub · Englisch B2';compare()};
el('clearjob').onclick=()=>{box.value='';out.replaceChildren();box.focus()};
})();
