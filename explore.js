document.addEventListener('DOMContentLoaded',()=>{
const icons={"chart-no-axes-combined":"<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 16v5\" />\n  <path d=\"M16 14.639V21\" />\n  <path d=\"M20 10.656V21\" />\n  <path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\" />\n  <path d=\"M4 18.463V21\" />\n  <path d=\"M8 14.656V21\" />\n</svg>\n","network":"<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" />\n  <rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" />\n  <rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\" />\n  <path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\" />\n  <path d=\"M12 12V8\" />\n</svg>\n","timer":"<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" />\n  <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" />\n  <circle cx=\"12\" cy=\"14\" r=\"8\" />\n</svg>\n","route":"<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15\" />\n  <circle cx=\"18\" cy=\"19\" r=\"3\" />\n  <circle cx=\"6\" cy=\"5\" r=\"3\" />\n</svg>\n","monitor-play":"<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z\" />\n  <path d=\"M12 17v4\" />\n  <path d=\"M8 21h8\" />\n  <rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\" />\n</svg>\n","boxes":"<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z\" />\n  <path d=\"m7 16.5-4.74-2.85\" />\n  <path d=\"m7 16.5 5-3\" />\n  <path d=\"M7 16.5v5.17\" />\n  <path d=\"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z\" />\n  <path d=\"m17 16.5-5-3\" />\n  <path d=\"m17 16.5 4.74-2.85\" />\n  <path d=\"M17 16.5v5.17\" />\n  <path d=\"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z\" />\n  <path d=\"M12 8 7.26 5.15\" />\n  <path d=\"m12 8 4.74-2.85\" />\n  <path d=\"M12 13.5V8\" />\n</svg>\n","joystick":"<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z\" />\n  <path d=\"M6 15v-2\" />\n  <path d=\"M12 15V9\" />\n  <circle cx=\"12\" cy=\"6\" r=\"3\" />\n</svg>\n"};
const tracks=[
['E-Commerce','chart-no-axes-combined','Wie finden Kunden das passende Produkt?','duftblick at-video pim seo export'],
['KI-Automation','network','Welche Arbeit kann KI vorbereiten und wer prüft sie?','akquise knowledge agenturportal joker mcp matching'],
['Webdesign','route','Wie wird aus Interesse eine konkrete Anfrage?','nk agentur veil jasonos'],
['Medien','monitor-play','Vom ersten Briefing bis zur Freigabe','studio club video veo licht angeln minjae'],
['Software','boxes','Wie bleiben technische Entscheidungen überprüfbar?','hermes hermes-studio labor'],
['Games & Grafik','joystick','Wie reagieren Spielwelten und Licht auf Eingaben?','tibia idle lab aurora']
];
const list=[{"id":"duftblick","title":"Duftkumpels","media":"<video muted playsinline loop preload=\"none\" poster=\"hamburg.webp\" src=\"hamburg-reel.mp4\" aria-hidden=\"true\"></video>","status":"Mandat"},{"id":"akquise","title":"KI-Automation im Vertrieb","media":"<video muted playsinline loop preload=\"none\" poster=\"pipeline.webp\" src=\"pipeline-preview.mp4\" aria-hidden=\"true\"></video>","status":"Eigenes Werkzeug"},{"id":"knowledge","title":"Knowledge Factory","media":"<video muted playsinline loop preload=\"none\" poster=\"knowledge.webp\" src=\"knowledge-preview.mp4\" aria-hidden=\"true\"></video>","status":"Entwicklung"},{"id":"at-video","title":"AtopicV","media":"<video muted playsinline loop preload=\"none\" poster=\"serum-cover.webp\" src=\"atopic.mp4\" aria-hidden=\"true\"></video>","status":"Entwurf"},{"id":"seo","title":"SEO-Cockpit","media":"<project-art aria-hidden=\"true\" kind=\"seo\"></project-art>","status":"Werkzeug"},{"id":"pim","title":"Produktdaten-Assistent","media":"<project-art aria-hidden=\"true\" kind=\"pim\"></project-art>","status":"Pilot"},{"id":"studio","title":"FlowKI Studio","media":"<video muted playsinline loop preload=\"none\" poster=\"studio.webp\" src=\"studio-preview.mp4\" aria-hidden=\"true\"></video>","status":"Teamprojekt"},{"id":"joker","title":"JokerSystems · MCP","media":"<project-art aria-hidden=\"true\" kind=\"joker\"></project-art>","status":"Open Source"},{"id":"club","title":"FlowKI Club","media":"<video muted playsinline loop preload=\"none\" poster=\"club-cover.webp\" src=\"club.mp4\" aria-hidden=\"true\"></video>","status":"Mitgründer"},{"id":"nk","title":"100+ Websites","media":"<project-art aria-hidden=\"true\" kind=\"nk\"></project-art>","status":"Kundenarbeit"},{"id":"agenturportal","title":"Agenturportal","media":"<project-art aria-hidden=\"true\" kind=\"agenturportal\"></project-art>","status":"Teamprototyp"},{"id":"export","title":"Shopify-Export","media":"<project-art aria-hidden=\"true\" kind=\"export\"></project-art>","status":"Werkzeug"},{"id":"mcp","title":"MCP Starter","media":"<project-art aria-hidden=\"true\" kind=\"mcp\"></project-art>","status":"Open Source"},{"id":"hermes","title":"Hermes-Projektbrett","media":"<project-art aria-hidden=\"true\" kind=\"hermes\"></project-art>","status":"Plugin"},{"id":"hermes-studio","title":"Hermes Studio","media":"<project-art aria-hidden=\"true\" kind=\"hermes-studio\"></project-art>","status":"UI-Beitrag"},{"id":"matching","title":"Job-Matching","media":"<project-art aria-hidden=\"true\" kind=\"matching\"></project-art>","status":"Internes Werkzeug"},{"id":"video","title":"Automatisierter Videoschnitt","media":"<project-art aria-hidden=\"true\" kind=\"video\"></project-art>","status":"Prototyp"},{"id":"veo","title":"Veo-Filmwerkstatt","media":"<project-art aria-hidden=\"true\" kind=\"veo\"></project-art>","status":"Experiment"},{"id":"licht","title":"EinFunkeLicht","media":"<project-art aria-hidden=\"true\" kind=\"licht\"></project-art>","status":"Eigenes Format"},{"id":"angeln","title":"Produktkampagne für Angelbedarf","media":"<img loading=\"lazy\" src=\"tackle.webp\" alt=\"\">","status":"Arbeitsprobe"},{"id":"minjae","title":"Min-jae","media":"<project-art aria-hidden=\"true\" kind=\"minjae\"></project-art>","status":"Konzept"},{"id":"agentur","title":"KI-Agenturseite","media":"<project-art aria-hidden=\"true\" kind=\"agentur\"></project-art>","status":"Prototyp"},{"id":"veil","title":"VEIL","media":"<img loading=\"lazy\" src=\"veil.webp\" alt=\"\">","status":"Konzept"},{"id":"labor","title":"Zeitreihen-Labor","media":"<project-art aria-hidden=\"true\" kind=\"labor\"></project-art>","status":"Lokale Forschung"},{"id":"tibia","title":"Empire Tibia","media":"<img src=\"atlas.webp\" alt=\"\">","status":"Privater Testbetrieb"},{"id":"idle","title":"Idle-Rollenspiel","media":"<project-art aria-hidden=\"true\" kind=\"idle\"></project-art>","status":"Spieleprototyp"},{"id":"lab","title":"Fluid","media":"<video muted playsinline loop preload=\"none\" poster=\"lab.webp\" src=\"lab-preview.mp4\" aria-hidden=\"true\"></video>","status":"Interaktive Grafik"},{"id":"aurora","title":"Aurora","media":"<video muted playsinline loop preload=\"none\" poster=\"aurora.webp\" src=\"aurora-preview.mp4\" aria-hidden=\"true\"></video>","status":"Interaktive Grafik"},{"id":"jasonos","title":"JasonOS","media":"<project-art aria-hidden=\"true\" kind=\"jasonos\"></project-art>","status":"Eigenes Produkt"}];
const get=s=>document.querySelector(s),place=current==='top'?get('.access'):get('.nextCase');
const group=tracks.findIndex(t=>t[3].split(' ').includes(current));
if(place&&(current==='top'||group>=0)){
 const wrap=document.createElement('div');wrap.className='discover';
 wrap.innerHTML='<small>Projektpfade / 29 Arbeiten</small><h3></h3><span role="status" class="announce9"></span><div class="switch8"></div><div class="cases8"></div>';
 place.before(wrap);
 const row=wrap.querySelector('.cases8'),tabs=wrap.querySelector('.switch8');
 function render(i){
  const [,icon,title,ids]=tracks[i];wrap.querySelector('h3').textContent=title;
  [...tabs.children].forEach((el,k)=>el.setAttribute('aria-pressed',i===k));
  row.innerHTML=ids.split(' ').filter(id=>id!==current).map(id=>{
   const item=list.find(e=>e.id===id);
   return '<a href="'+pages[id]+'"><div>'+item.media+'</div><small>'+item.status+'</small><b>'+item.title+' ↗</b></a>'
  }).join('');
  wrap.querySelector('.announce9').textContent=tracks[i][0]+' · '+row.children.length+' Projekte';
  if(row.querySelector('project-art')&&!customElements.get('project-art')&&!get('script[src^="artifacts.js"]')){
   const script=document.createElement('script');script.src='artifacts.js?v=commerce5';script.onload=()=>window.dispatchEvent(new CustomEvent('jr-motion',{detail:!paused}));document.body.append(script)
  }
  if(!paused)Array.from(row.children).forEach((a,k)=>a.animate([{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:250,delay:k*35,fill:'backwards',easing:'cubic-bezier(.23,1,.32,1)'}));
  row.querySelectorAll('video').forEach(v=>{
   v.muted=true;
   const update=()=>{if(!paused&&!document.hidden&&v._in&&!navigator.connection?.saveData)v.play().catch(()=>{});else v.pause()};
   v._sync=update;obs.observe(v);
  });
 }
 const obs=new IntersectionObserver(entries=>entries.forEach(e=>{e.target._in=e.isIntersecting;e.target._sync()}));
 const refresh=()=>row.querySelectorAll('video').forEach(v=>v._sync());
 window.addEventListener('jr-motion',refresh);document.addEventListener('visibilitychange',refresh);
 tracks.forEach(([label,icon],i)=>{const a=document.createElement('button');a.innerHTML=icons[icon]+label;a.onclick=()=>{obs.disconnect();render(i);const u=new URL(location.href);u.searchParams.set("thema",i+1);history.replaceState(null,"",u)};tabs.append(a)});
 const selected=Number(new URLSearchParams(location.search).get("thema"))-1;render(tracks[selected]?selected:Math.max(0,group));
}
if(current==='akquise'){
 const box=document.createElement('div');box.className='compare8';
 box.innerHTML='<small>'+icons.timer+' Szenariorechner · Beispielwerte</small><h3>Wie viel Zeit bleibt fürs Gespräch?</h3><div class="calc8"><div></div><div><output aria-live="polite"></output><p>pro Woche</p><div class="bars8"></div></div></div><p>Rechenbeispiel für die Vorbereitung. Die zweite Zeit umfasst Entwurf, Kontrolle und Korrekturen. Einrichtung und laufende Wartung sind ausgeklammert.</p>';
 get('automation-demo').parentNode.querySelector('.pair').after(box);
 const inputs=[['Kontakte pro Woche',1,100,20,''],['Von Hand',1,60,25,' min'],['Mit KI und Prüfung',1,60,12,' min']].map(([label,min,max,value,unit])=>{
 const l=document.createElement('label');l.innerHTML=label+'<b></b><input type="range" min="'+min+'" max="'+max+'" value="'+value+'">';box.querySelector('.calc8>div').append(l);
 const r=l.querySelector('input');r.oninput=update;r.dataset.unit=unit;return r});
 function update(){
 const [n,a,b]=inputs.map(r=>{r.previousElementSibling.textContent=r.value+r.dataset.unit;return +r.value});
 const h=m=>Math.floor(m/60)+' h '+m%60+' min';
 box.querySelector('output').textContent=h(n*Math.abs(a-b))+(a>b?' gespart':a<b?' mehr':' Unterschied');
 box.querySelector('.bars8').innerHTML=[a,b].map((x,i)=>(i?'Mit KI':'Manuell')+' · '+h(n*x)+'<div style="width:'+100*x/Math.max(a,b)+'%"></div>').join('')
 }update()
}
if(current==='duftblick'){
 const b=document.createElement('button');b.textContent='Klickrate';b.id='ctr8';get('#views').after(b);b.setAttribute('aria-pressed','false');
 b.onclick=()=>{
 [get('#clicks'),get('#views')].forEach(a=>a.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');
 const rates=[400,511,575,947,975,1212,1376].map((x,i)=>100*x/[9526,15170,17413,19935,24972,50933,52612][i]);
 const pct=x=>x.toFixed(2).replace('.',',')+' %';
 get('#growth').textContent=pct(rates[0])+' → '+pct(rates[6]);
 get('#chart').innerHTML=rates.map((r,i)=>'<div>'+pct(r).replace(' %','%')+'<em style="height:'+130*r/Math.max(...rates)+'px"></em>'+'Mai Jun Jul Aug Sep Okt Nov'.split(' ')[i]+'</div>').join('')
 };
 [get('#clicks'),get('#views')].forEach(a=>a.addEventListener('click',()=>b.setAttribute('aria-pressed','false')))
}
});
if(current==='tibia'){
 const send=document.querySelector('#send8'),loss=document.querySelector('#loss8'),point=document.querySelector('.wirePath i'),log=document.querySelector('.wire8 output');
 send.onclick=async()=>{
  send.disabled=loss.disabled=true;
  const pass=async(reverse)=>{
   const end=point.parentNode.clientWidth-point.clientWidth;
   if(!paused)await point.animate([{transform:'translateX('+(reverse?end:0)+'px)'},{transform:'translateX('+(reverse?0:end)+'px)'}],{duration:620,easing:'ease-in-out'}).finished;
   point.style.transform='translateX('+(reverse?0:end)+'px)';
  };
  log.textContent='Client → Server · '+JSON.stringify({event:'ping',id:1});
  await pass(false);
  if(loss.checked)log.textContent='Keine Antwort · Der Hinweg funktioniert. Prüfe den Rückweg zum Client.';
  else{log.textContent='Server → Client · Antwort gesendet';await pass(true);log.textContent='Antwort bestätigt · '+JSON.stringify({event:'pong',id:1})}
  send.disabled=loss.disabled=false;
 }
}
if(current==='top'&&!document.querySelector('#cover35')){
 const hero=document.querySelector('.portal'),canvas=document.createElement('canvas'),g=canvas.getContext('2d');
 canvas.className='ribbon9';canvas.setAttribute('aria-hidden','true');canvas.width=1200;canvas.height=620;hero.prepend(canvas);
 const slides=[...hero.querySelectorAll('.feature')],colors=['#e9b367','#8effd9','#aa89ff','#83c5ff','#b3a5ff','#42eadd'];
 const copy=['128 Ratgeber führen zu 60 Düften','Recherche → Entwurf → Freigabe','Vom Rechercheauftrag zu fünf Filmideen','12 Liquid-Abschnitte für den Shop','Schnitt und Freigabe in einer Vorschau','Vom Magazin in die Community'];
 const line=document.createElement('div');line.className='line9';hero.querySelector('.choices').after(line);
 let color,t=0,last=0,frame,visible=false,amp=0;
 function draw(){
  g.clearRect(0,0,1200,620);
  for(let i=0;i<30;i++){
   g.beginPath();g.strokeStyle=color;g.globalAlpha=.095+i*.003;
   for(let x=0;x<=1200;x+=8){
    const y=510-310*x/1200+(68+amp)*Math.sin(.007*x+t+i*.053)+i*4.2+32*Math.sin(x*.012-t*.4);
    g.lineTo(x,y)
   }g.stroke()
  }
 }
 function update(){
 const i=Math.max(0,slides.findIndex(a=>!a.hidden));color=colors[i];line.textContent=copy[i];hero.style.setProperty('--beam',color);draw();
 }
 const obs=new MutationObserver(update);slides.forEach(a=>obs.observe(a,{attributes:true,attributeFilter:['hidden']}));
 function tick(now){if(now-last>42){t+=Math.min(.04,(now-last)*.0004);last=now;draw()}frame=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(frame);if(visible&&!paused&&!document.hidden)frame=requestAnimationFrame(tick)}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(hero);
 hero.onpointermove=e=>{if(!paused)amp=65*(e.clientX-hero.getBoundingClientRect().left)/hero.clientWidth};
 document.addEventListener('visibilitychange',sync);window.addEventListener('jr-motion',sync);update()
}
if(current==='tibia'){
 const box=document.querySelector('.mentor9'),output=box.querySelector('output');
 box.oninput=()=>{
 const [m,a,x]=[...box.querySelectorAll('input')].map(e=>{e.previousElementSibling.textContent=e.value;return +e.value});
 output.textContent=m<50?'Mentor braucht Level 50.':a>30?'Lehrling darf höchstens Level 30 haben.':'+'+Math.floor(x/10)+' EP Gruppenbonus';
 };box.oninput()
}