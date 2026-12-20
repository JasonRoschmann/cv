(()=>{
const $=id=>document.getElementById(id),all=selector=>[...document.querySelectorAll(selector)];
const mobile=matchMedia('(max-width:1000px)'),body=document.body, menu=$('menuToggle'),palette=$('palette'),field=$('find'),pan=document.querySelector('profile-console');
const entries=[
['top','Profil','home jason roschmann hamburg remote start'],
['auswahl','Projektübersicht','portfolio projekte webdesign'],
['duftblick','Duftkumpels','shopify crm klaviyo warenkorb checkout json ld'],
['google','Suchergebnisse & Werbebudget','seo suchmaschinen google ads merchant center analytics cpa roas'],
['at-video','AtopicV','serum shopify liquid produktdesign'],
['nk','100+ Kundenwebsites','nk24 next.js typescript playwright webentwicklung'],
['club','FlowKI Club & Studio','discord community video schnitt youtube'],
['joker','JokerSystems','claude mcp ki open source git'],
['skills','Kompetenzen','skills werkzeuge technik python'],
['werdegang','Werdegang','erfahrung ausbildung vertrieb lebenslauf'],
['unterlagen','Original-PDFs','download dokumente lebenslauf portfolio'],
['chat','Fragen stellen','hilfe chat frage konsole terminal'],
['match','Stellenabgleich','job stellenanzeige matching'],
['lab','Motion Lab','fluid experiment grafik animation'],
['kontakt','Kontakt','email linkedin sprechen']
].map(([id,title,terms])=>({id,title,terms}));
const indexer=new Fuse(entries,{keys:['title','terms','id'],ignoreLocation:true,threshold:.32});
let selected=0,visibleRows=[],active='';
function setMenu(open){
 body.classList.toggle('drawer',mobile.matches&&open);
 body.classList.toggle('compact',!mobile.matches&&!open);
 $('veil').hidden=!mobile.matches||!open;
 menu.setAttribute('aria-expanded',open);
 menu.setAttribute('aria-label',open?'Menü schließen':'Menü öffnen');
 if(mobile.matches)for(const e of all('main,footer,.dock'))e.inert=open;
 else for(const e of all('main,footer,.dock'))e.inert=false;
}
setMenu(!mobile.matches);
mobile.addEventListener('change',()=>setMenu(!mobile.matches));
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true');
$('veil').onclick=()=>setMenu(false);
function render(){
 const q=field.value.trim();
 visibleRows=q?indexer.search(q).map(hit=>hit.item):entries;
 selected=0;
 const results=$('results');results.replaceChildren();results.scrollTop=0;
 if(!visibleRows.length){results.textContent='Kein Treffer. Probiere Shopify, Python oder FlowKI.';return}
 visibleRows.forEach(({title,id},i)=>{
 const btn=document.createElement('button'),suffix=document.createElement('span');
 btn.textContent=title;suffix.textContent='/'+id;btn.append(suffix);
 btn.onclick=()=>{palette.close();go(id)};
 if(!i)btn.className='active';results.append(btn);
 });
}
function openSearch(q=''){
 if(mobile.matches)setMenu(false);
 field.value=q;render();palette.showModal();field.focus();
 if(!paused)anime({targets:palette,translateY:[-10,0],opacity:[.5,1],duration:220,easing:'easeOutQuad'});
}
all('[data-command]').forEach(b=>b.onclick=()=>openSearch());
$('closeSearch').onclick=()=>palette.close();
palette.onclick=e=>{if(e.target===palette)palette.close()};
field.oninput=render;
field.onkeydown=e=>{
 if(!visibleRows.length)return;
 if(e.key==='Enter'){e.preventDefault();$('results').children[selected].click();return}
 if(!['ArrowDown','ArrowUp'].includes(e.key))return;
 e.preventDefault();selected=(selected+(e.key==='ArrowDown'?1:-1)+visibleRows.length)%visibleRows.length;
 all('#results button').forEach((btn,i)=>btn.classList.toggle('active',i===selected));
 $('results').children[selected].scrollIntoView({block:'nearest'});
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&palette.open){e.preventDefault();palette.close();return}
 if(e.key==='Escape'&&body.classList.contains('drawer')){setMenu(false);menu.focus();return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(palette.open)palette.close();else openSearch();return}
 if(e.key==='/'&&!palette.open&&!e.composedPath().some(node=>node.matches?.('input,textarea,[contenteditable]'))){e.preventDefault();$('quickInput').focus()}
});
function mark(id){
 if(active===id)return;active=id;
 const label=entries.find(x=>x.id===id)?.title||'Profil';
 $('where').textContent=label;$('trail').textContent='~/ '+label;
 const group=id==='lab'?'lab':['skills','match','chat'].includes(id)?'chat':['werdegang','unterlagen'].includes(id)?'werdegang':['top','kontakt'].includes(id)?'top':'auswahl';
 for(const a of all('#explorer nav a,.dock a,#tabs a,.shelf a')){
 const target=a.hash.slice(1);
 const on=target===(a.closest('#tabs')?group:a.closest('.dock')?(group==='chat'?'chat':group==='werdegang'?'unterlagen':id==='lab'?'':group):id==='joker'?'club':id==='google'?'duftblick':id);
 if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
 }
}
function go(id,push=true){
 if(mobile.matches)setMenu(false);
 const mode={skills:'skills',match:'match',chat:'ask'}[id],target=$(mode?'chat':id);
 if(!target)return;
 
 if(push&&location.hash!=='#'+id)history.pushState(null,'','#'+id);
 if(mode)pan.openMode(mode,false);
 if(id==='top')window.scrollTo(0,0);else target.scrollIntoView({behavior:'instant',block:'start'});
 if(mode){pan.openMode(mode,true);target.scrollIntoView({behavior:'instant',block:'start'})}
 else if(push){target.setAttribute('tabindex','-1');target.focus({preventScroll:true})}
 mark(id);
 if(!paused){
 const title=target.querySelector('h2,h1,.works strong');
 if(title){anime.remove(title);anime({targets:title,translateX:[-12,0],opacity:[.4,1],duration:320,easing:'easeOutCubic'})}
 }
}
document.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
 const a=e.composedPath().find(node=>node.matches?.('a[href^="#"]'));
 if(a){e.preventDefault();go(a.hash.slice(1))}
});
window.addEventListener('hashchange',()=>go(location.hash.slice(1)||'top',false));
all('[data-tech]').forEach(btn=>btn.onclick=()=>{ $('quickInput').value=btn.dataset.tech;$('quick').requestSubmit() });
const aliases={hilfe:'chat',fragen:'chat',projekte:'auswahl',portfolio:'auswahl',skills:'skills',job:'match',match:'match',pdf:'unterlagen',cv:'werdegang',fluid:'lab',kontakt:'kontakt'};
$('quick').onsubmit=e=>{
 e.preventDefault();const q=$('quickInput').value.trim();
 if(!q||q==='/hilfe'){openSearch();return}
 if(q[0]==='/'){const cmd=q.slice(1).toLowerCase();if(aliases[cmd]||entries.some(x=>x.id===cmd))go(aliases[cmd]||cmd);else openSearch(cmd);return}
 go('chat');const input=pan.shadowRoot.querySelector('#q');input.value=q;input.form.requestSubmit();
};
const track=entries.filter(x=>$(x.id)&&!['top','match','skills'].includes(x.id));
let frame=0;
function spy(){
 frame=0;let id='top',y=innerWidth<761?112:158;
 for(const item of track){const r=$(item.id).getBoundingClientRect();if(r.top<=y&&r.bottom>y)id=item.id}
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)id='kontakt';
 if(id==='top'&&$('auswahl').getBoundingClientRect().top<=y)id='auswahl';
 if(id==='chat'&&['skills','match'].includes(active))return;
 mark(id);
}
addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(spy)},{passive:true});
const film=$('shopfilm');let showing=false;
function syncFilm(){
 if(showing&&!paused&&!document.hidden&&!navigator.connection?.saveData)film.play().catch(()=>{});else film.pause();
}
new IntersectionObserver(([e])=>{showing=e.isIntersecting;syncFilm()},{threshold:.1}).observe(film);
document.addEventListener('visibilitychange',syncFilm);
function syncMotion(){
 $('pause').textContent=paused?'▶ Motion':'Ⅱ Motion';
 $('pause').title=paused?'Animationen einschalten':'Animationen pausieren';
 window.dispatchEvent(new CustomEvent('jr-motion',{detail:!paused}));
 syncFilm();
}
$('pause').addEventListener('click',syncMotion);motion.addEventListener('change',syncMotion);syncMotion();
if(!paused)anime({targets:'.techs button',translateY:[8,0],opacity:[.25,1],delay:anime.stagger(45),duration:400,easing:'easeOutQuad'});
if(!paused)anime({targets:'.brand img',rotate:[-25,0],scale:[.6,1],duration:550,easing:'easeOutBack'});
document.fonts.ready.then(()=>{if(location.hash)go(location.hash.slice(1),false);else spy()});
})();