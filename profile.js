customElements.define('profile-console',class extends HTMLElement{
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  const data=[
   ['Commerce','Shopify','shopify|shop|shops|e commerce|ecommerce|duftkumpels|ratgeber|metafelder|umsatz','Bei Duftkumpels arbeitete ich zwei Monate intensiv an Shopdesign, Meta, SEO, GEO und AEO. Ich verknüpfte 128 Ratgeber mit 60 Düften. Innerhalb weniger Monate stieg der monatliche Onlineumsatz des Shops von 4.000–5.000 € auf 10.000–20.000 €. Danach folgten einzelne Aufträge.','duftblick'],
   ['Commerce','Liquid','liquid|atopicv|theme|themes|shopify liquid|produktseite|webdesign','Für die mobile Serumseite von AtopicV konzipierte ich zwölf wiederverwendbare Liquid-Abschnitte. Das Projekt ist in Entwicklung.','at-video'],
   ['Commerce','Klaviyo','klaviyo|checkout|crm|warenkorb|email marketing|e mail marketing|kundenbindung','Wer die Erinnerung auf einem anderen Gerät öffnete, verlor seine Auswahl. Ich ersetzte den Warenkorb-Link in Klaviyo durch einen persönlichen Checkout-Link.','duftblick'],
   ['Marketing','SEO','seo|suchmaschinenoptimierung|sichtbarkeit|google suche|search console|klicks|wachstum|ergebnisse|kennzahlen','Die organischen Google-Klicks bei Duftkumpels stiegen von Mai bis November 2026 um 244 %. Ich prüfte 700 URLs und setzte Canonicals für 19 doppelte Beiträge.','google'],
   ['Marketing','GEO & AEO','geo|aeo|json ld|strukturierte daten|ki suche|canonical','Ich strukturierte Antworten auf zehn Käuferfragen nach Produkteigenschaften und ergänzte Produktdaten als JSON-LD.','google'],
   ['Marketing','GA4 & Merchant Center','ga4|google analytics|analytics|merchant center|feed|tracking|produktfeed','Ich glich GA4-Käufe mit Shopify ab. Durch Korrekturen an drei Produkten sank die Zahl der Feed-Ablehnungen von 119 auf 8.','google'],
   ['Marketing','Google Ads','google ads|sea|cpa|roas|werbung|performance marketing','Ich plante Suchkampagnen für sechs kaufnahe Begriffe. Die Arbeitsprobe zeigt, wie variable Kosten und Zielbeitrag den maximalen Preis pro Kauf bestimmen.','google'],
   ['Entwicklung','Next.js & TypeScript','next js|nextjs|typescript|nk24|frontend|webentwicklung|playwright|e2e','Bei NK24 bleibt die Artikelnummer beim Sprachwechsel erhalten. Mit Playwright prüfte ich die Übergabe ins Anfrageformular.','nk'],
   ['Entwicklung','Python & GraphQL','python|graphql|lighthouse|github actions|ci cd|automatisierung|automation','Mein Skript prüft Übersetzungen vor dem Shopify-Import auf fehlende Links und verändertes HTML. Lighthouse-Tests laufen in GitHub Actions.','duftblick'],
   ['Entwicklung','React & Docker','react|docker|git|weiterbildung|matrixcode','In der Weiterbildung bei Matrixcode entwickelte ich React-Oberflächen und arbeitete im Team mit Git und Docker.','werdegang'],
   ['KI','Claude & MCP','ki|ai|mcp|claude|jokersystems|discord bot|api|open source','Mein Discord-Bot sucht über die Claude API im Magazin. Für JokerSystems entwickelte ich einen MCP-Server mit vier Werkzeugen und einem Funktionstest.','joker'],
   ['KI','FlowKI Studio','studio|videoschnitt|video|shorts|social media|untertitel|teamprojekt','Mein Schnittwerkzeug ermöglicht bis zu drei Fassungen eines Clips. Die Redaktion kann direkt in der Vorschau Feedback geben und freigeben.','github'],
   ['Praxis','Community','community|moderation|club|discord|flowki|mitgründer','Als Mitgründer des FlowKI Clubs moderiere ich KI-Treffen. Der Discord hatte im Dezember 2026 133 Mitglieder.','club'],
   ['Praxis','Vertrieb','vertrieb|b2b|sales|akquise|außendienst|kaltakquise|verkauf|kundenberatung','Vier Jahre im Außendienst haben mich geprägt. Ich gewann Privat- und Geschäftskunden, klärte Einwände und verhandelte Abschlüsse.','werdegang'],
   ['Praxis','Werdegang','erfahrung|berufserfahrung|lebenslauf|werdegang|freiberuflich|websites|projekte|profil','Seit August 2024 arbeite ich freiberuflich. Zu meinen Projekten gehören über 100 Kundenwebsites außerhalb von Shopify.','werdegang'],
   ['Praxis','Sprachen','sprachen|deutsch|englisch|polnisch|chinesisch','Deutsch ist meine Muttersprache. Ich spreche Englisch auf B1-Niveau, Polnisch mündlich und lerne Chinesisch.','werdegang'],
   ['Praxis','Kontakt','kontakt|erreichen|email|standort|hamburg|remote','Ich bin in Hamburg und arbeite auch remote. Meine E-Mail und Profile findest du im Kontaktbereich.','kontakt']
  ];
  for(const item of works)if(!data.some(row=>row[4]===item.id))data.push([item.category,item.title,[item.title,...item.tools.split(', ')].map(x=>x.toLowerCase()).join('|'),item.summary,item.id]);
  const modes=['ask','match','skills'],filters=['Alle',...new Set(data.map(row=>row[0]))];
  root.innerHTML=`<style>
  :host{display:block;min-width:0;container-type:inline-size;--hi:#e1ff52;color:#f5f6f7;font:15px/1.55 Inter,Arial,sans-serif}
  *{box-sizing:border-box}section{border:1px solid #ffffff26;border-radius:20px;overflow:hidden;background:#15171c}
  header,nav,form,aside,.filters{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  header{justify-content:space-between;font:12px monospace;letter-spacing:.06em;padding:18px 4%;color:#c3c6cc}
  header b,a{color:var(--hi)}nav{background:#0d0f12;gap:0;display:grid;grid-template-columns:repeat(3,1fr)}
  button,input,textarea{font:inherit;color:inherit;background:#21242a;border:1px solid #ffffff25;border-radius:9px;padding:10px 14px;min-width:0}
  button{font-size:14px;cursor:pointer;min-height:44px}button:hover{border-color:var(--hi)}
  nav button{border:0;border-bottom:2px solid transparent;border-radius:0;background:transparent;padding:12px 3px}
  [aria-pressed=true]{color:var(--hi);background:#262a21;border-color:var(--hi)}
  :focus-visible{outline:2px solid white;outline-offset:-3px}
  main{padding:4%}label{width:100%;font-size:clamp(18px,3cqw,26px);font-weight:600;letter-spacing:-.03em}
  input,textarea{flex:1;background:#0d0f12;font-size:16px;min-width:min(100%,210px)}textarea{flex:1 0 100%;resize:vertical;min-height:110px}
  ::placeholder{color:#a7abb5}form button:first-of-type{background:var(--hi);color:#141615;font-weight:600}
  aside{margin-top:10px}aside button,.filters button{padding:7px 12px;font-size:13px;border-radius:24px}
  p{margin:8px 0;color:#c5c9d1}small{display:block;color:#b6bbc3;margin-top:12px}
  [role=status]{font:13px/1.6 monospace;color:var(--hi);margin:22px 0 10px}
  article{padding:18px 0;border-top:1px solid #ffffff20}article:last-child{padding-bottom:0}
  a{font-size:14px;text-underline-offset:4px}strong{font-size:18px}ul{margin:0;padding:0;list-style:none;max-height:420px;overflow:auto;scrollbar-color:#60646e transparent}
  li{padding-right:10px}li+li{border-top:1px solid #ffffff20}li:last-child{padding-bottom:16px}
  [hidden]{display:none!important}@container(max-width:480px){nav button{font-size:12px}input{flex-basis:100%}header{font-size:10px}form button{flex:1}main{padding:18px 5%}}
  </style><section aria-label="Profil durchsuchen"><header><b>&gt;_ JASON / PROFIL</b><span>LOKALE SUCHE</span></header>
  <nav aria-label="Profilansicht">${['Fragen','Stellencheck','Skills'].map((t,i)=>'<button aria-controls="'+modes[i]+'">'+t+'</button>').join('')}</nav>
  <main><div id="ask"><form><label for="q">Was möchtest du über mich wissen?</label><input id="q" type="search" maxlength="400" placeholder="Frage oder Stichwort" autocomplete="off" required><button>Suchen ↵</button></form>
  <aside>${['Wie nutze ich KI?','Was brachte SEO?','Wie löse ich Checkout-Probleme?'].map(t=>'<button>'+t+'</button>').join('')}</aside></div>
  <div id="match" hidden><form><label for="job">Welche Erfahrung passt zur Stelle?</label><textarea id="job" placeholder="Stellenanzeige hier einfügen …" required></textarea><button>Abgleichen ↵</button><button type="button">Leeren</button></form></div>
  <div id="skills" hidden><div class="filters" role="group" aria-label="Fachbereich">${filters.map(t=>'<button>'+t+'</button>').join('')}</div></div>
  <small>Stichwortsuche in meinen Projektbeispielen. Eingaben bleiben im Browser und werden von mir nicht gespeichert.</small>
  <div role="status"></div><ul aria-label="Passende Profilbelege"></ul></main></section>`;
  const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
  let mode='ask',filter='Alle';
  const norm=s=>' '+s.toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim()+' ';
  function display(rows,info){
   $('[role=status]').textContent=info;
   $('ul').innerHTML=rows.map(([,title,,description,id])=>'<li><article><strong>'+title+'</strong><p>'+description+'</p><a href="'+pages[id]+'" >Zum Beleg für '+title+' ↘</a></article></li>').join('');
   $('ul').scrollTop=0;
  }
  function search(){
   if(mode==='skills'){
    all('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter));
    const rows=data.filter(row=>filter==='Alle'||row[0]===filter);
    return display(rows,rows.length+' Themen · '+filter);
   }
   const job=mode==='match',query=norm($(job?'#job':'#q').value);
   if(!query.trim())return job?display([],'Der Abgleich zeigt nur erkannte Stichwörter und prüft keine vollständige Eignung.'):display([data[0],data[10]],'Auswahl aus dem Profil');
   const score=row=>row[2].split('|').reduce((n,key)=>n+(query.includes(norm(key))?key.length:0),0);
   const rows=data.map(row=>({row,n:score(row)})).filter(item=>item.n).sort((a,b)=>b.n-a.n).map(item=>item.row);
   if(!rows.length)return display([],'Keine passenden Belege gefunden. Versuche ein Stichwort wie Shopify, Python oder Vertrieb.');
   display(rows,rows.length+' passende Themen'+(job?' · Nur erkannte Stichwörter, keine Bewertung der Eignung.':''));
  }
  this.openMode=(next,focus=true)=>{
   if(!modes.includes(next))return;
   mode=next;
   all('nav button').forEach((btn,i)=>{
    const active=modes[i]===mode;
    btn.setAttribute('aria-pressed',active);$('#'+modes[i]).hidden=!active;
   });
   search();
   if(focus)$('#'+mode+' '+({ask:'input',match:'textarea',skills:'button[aria-pressed=true]'})[mode]).focus();
  };
  all('nav button').forEach((b,i)=>b.onclick=()=>{location.href=pages[['chat','match','skills'][i]]});
  all('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();search()});
  all('aside button').forEach(b=>b.onclick=()=>{$('#q').value=b.textContent;search()});
  all('.filters button').forEach(b=>b.onclick=()=>{filter=b.textContent;search()});
  $('#match button[type=button]').onclick=()=>{$('#job').value='';this.openMode('match')};
  all('input,textarea').forEach(field=>field.oninput=()=>display([],field.value.trim()?'Mit der Schaltfläche suchen.':''));
  this.openMode('ask',false);
 }
});