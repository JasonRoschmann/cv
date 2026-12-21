(()=>{
const explorer=document.getElementById('explorer')
if(!explorer||explorer.dataset.shell33)return
explorer.dataset.shell33='ready'
const style=document.createElement('style')
style.textContent=`
@media screen{
body .bar{background:linear-gradient(100deg,#151b22,#10141b 75%);box-shadow:0 1px 0 #fff1}
body .bar #searchOpen{background:#090f16;border:1px solid #90b4d03d;box-shadow:inset 0 2px 6px #0005;border-radius:10px}
body .bar #searchOpen:hover{border-color:#9cddcc}
body #tabs{background:#0b0f15;gap:3px;padding:4px 8px 0}
body #tabs a{border:1px solid transparent;border-radius:8px 8px 0 0;background:#121820}
body #tabs a[aria-current]{background:linear-gradient(#273433,#172220);color:#e5fff7;border-color:#94ebce40;box-shadow:inset 0 2px #98ecd0}
body #tabs a:hover{background:#1b2931}
body #explorer .identity{background:radial-gradient(ellipse at 5% 0,#29434655,transparent 73%)}
body #explorer .identity img{border-radius:11px;box-shadow:0 0 0 2px #a0ffdd55}
body #explorer .launch24{gap:7px}
body #explorer .launch24 a{padding:10px 7px;isolation:isolate;border-radius:10px}
body #explorer .launch24 a:first-child{border-color:#efb76f77}
body #explorer .launch24 a:last-child{border-color:#84e8dc66}
body #explorer .launch24 a:before{background:linear-gradient(180deg,#0e141b10,#0d131838 32%,#0b1118 100%)}
body #explorer .launch24 a:after{content:'';position:absolute;bottom:0;left:8px;height:2px;width:40%;background:#f0bb78}
body #explorer .launch24 a:last-child:after{background:#8ff0dc}
body #explorer nav a{border-radius:8px;font:550 13px/1.35 Manrope,sans-serif}
body #explorer nav a[aria-current]{box-shadow:inset 3px 0 #ddff52;background:linear-gradient(95deg,#dfff521a,transparent)}
body #explorer nav a img{border-radius:5px}
body #explorer nav a[data-to=duftblick] img,body #explorer nav a[data-to=akquise] img{width:26px;height:22px;object-fit:cover}
body #explorer summary{font-weight:700}
body .bar :focus-visible,body #tabs a:focus-visible,body #explorer :focus-visible{outline:2px solid #a1ffdc;outline-offset:-3px}
body .dock [aria-current] svg{filter:drop-shadow(0 0 5px #dfff5260)}
body[data-page=auswahl] .pagehead{background:radial-gradient(ellipse at 96% 0,#4eada325,transparent 58%);padding-bottom:20px}
body[data-page=auswahl] .pagehead h1{font-size:clamp(34px,4.2vw,72px);line-height:1.04;letter-spacing:-.055em}
#focus33{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:0 0 20px}
#focus33 button{--c:#ffd08c;display:grid;position:relative;isolation:isolate;overflow:hidden;text-align:left;align-items:center;justify-content:stretch;gap:5px;color:white;background:#10171e;padding:clamp(16px,1.7vw,28px);border:1px solid #ffffff36;border-radius:16px;cursor:pointer;min-width:0;white-space:normal;transform:none}
#focus33 button+button{--c:#81f0dc}
#focus33 button:before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0a1015 2%,#0a1015ed 26%,#0a10159a 65%,#0a10152b);z-index:-1}
#focus33 img{position:absolute;right:0;top:0;width:85%;height:100%;object-fit:cover;z-index:-2}
#focus33 small,#focus33 strong,#focus33 span{display:block;color:white;text-shadow:0 1px 4px #000;background:none;margin:0}
#focus33 small{font:700 11px/1.5 monospace;letter-spacing:.08em;color:var(--c)}
#focus33 strong{font:800 clamp(19px,2.1vw,34px)/1.17 Manrope,sans-serif;letter-spacing:-.035em;margin:4px 0}
#focus33 span{font:600 14px/1.44 Manrope,sans-serif;max-width:29ch}
#focus33 em{width:fit-content;margin-top:8px;padding:7px 10px;background:#11171cdb;color:var(--c);border:1px solid currentColor;border-radius:7px;font:700 12px Manrope,sans-serif}
#focus33 button:is(:hover,[aria-pressed=true]){border-color:var(--c);box-shadow:inset 0 0 0 1px var(--c)}
#focus33 [aria-pressed=true] em{color:#11181c;background:var(--c);border-color:var(--c)}
body[data-page=auswahl] .filters button{min-height:40px;border-radius:9px}
body[data-page=auswahl] .filters input{background:#121920;border-radius:9px;border:1px solid #ffffff35}
body[data-page=auswahl] .tile{background:linear-gradient(160deg,#1b232d,#10151b);border-radius:18px;border-color:#9bbdda30}
body[data-page=auswahl] .tile:is(:hover,:focus-visible){border-color:#8ae8cd;box-shadow:0 8px 26px #0006}
body[data-page=auswahl] .tile small{color:#a7e4d6}
body[data-page=auswahl] .tile>div>span{background:#0d1118e0;letter-spacing:.08em}
@media(max-width:780px){
#focus33{grid-template-columns:1fr;gap:9px;margin-bottom:16px}
#focus33 button{padding:14px;gap:2px}
#focus33 strong{font-size:21px}
#focus33 span{font-size:13px;max-width:25ch}
#focus33 em{font-size:11px;margin-top:5px;padding:5px 8px}
body[data-page=auswahl] .filters{gap:6px}
body[data-page=auswahl] .filters button{padding:8px 10px;min-height:42px}
body[data-page=auswahl] .filters input{font-size:16px}
body #explorer nav a{font-size:14px}
}
@media(prefers-reduced-motion:no-preference) and (hover:hover){
body:not(.paused) #focus33 img,body:not(.paused) .archive .tile>div :is(img,video){transition:scale .55s cubic-bezier(.16,1,.3,1)}
body:not(.paused) #focus33 button:hover img,body:not(.paused) .archive .tile:hover>div :is(img,video){scale:1.045}
body:not(.paused) #explorer .launch24 a:after{transition:width .32s ease}
body:not(.paused) #explorer .launch24 a:hover:after{width:85%}
}
}
`
document.head.append(style)
const filters=document.querySelector('.pagehead .filters')
if(!filters||!document.querySelector('.archive')||!document.body.matches('[data-page=auswahl]'))return
const bar=document.createElement('div')
bar.id='focus33'
bar.setAttribute('role','group')
bar.setAttribute('aria-label','Projektschwerpunkt auswählen')
const get=k=>filters.querySelector('[data-filter="'+k+'"]')
const search=document.querySelector('#catalogSearch')
const all=get('Alle')
if(!all||!get('KI')||!get('Commerce'))return
for(const [key,asset,tag,title,copy] of [
 ['Commerce','showcase/duftreise.webp','01 / SHOPIFY','E-Commerce','Von der ersten Suchanfrage bis zum Kauf auf einem zweiten Gerät.'],
 ['KI','sales38.svg','02 / AUTOMATION','KI im Vertrieb','Aus Betriebsdaten entsteht ein Entwurf, den du selbst prüfen kannst.']
]){
 const target=get(key),btn=document.createElement('button')
 btn.type='button'
 btn.innerHTML='<img alt="" src="'+asset+'"><small>'+tag+'</small><strong>'+title+'</strong><span>'+copy+'</span><em></em>'
 function sync(){
  const active=target.getAttribute('aria-pressed')==='true'
  btn.setAttribute('aria-pressed',String(active));btn.querySelector('em').textContent=active?'Alle Projekte anzeigen ×':'Projekte filtern ↓'
 }
 btn.onclick=()=>{
  if(search)search.value=''
  ;(target.getAttribute('aria-pressed')==='true'?all:target).click()
  sync()
  if(innerWidth<=780){filters.style.scrollMarginTop='76px';filters.scrollIntoView({block:'start',behavior:'instant'})}
 }
 new MutationObserver(sync).observe(target,{attributes:true,attributeFilter:['aria-pressed']})
 sync();bar.append(btn)
}
filters.before(bar)
document.querySelector('#count')?.setAttribute('aria-live','polite')
})()