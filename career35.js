;(()=>{
const cv=document.getElementById('werdegang')
if(!cv||cv.querySelector('.rail35'))return
const points=[...cv.querySelectorAll(':scope>article')]
const chapters=[
 ['Shopify · Liquid · KI','hamburg.webp','hamburg-reel.mp4','M3 5h18v12H3zM8 21h8M12 17v4M9 8l-3 3 3 3M15 8l3 3-3 3'],
 ['React · Git · Docker','serum-cover.webp','atopic.mp4','M2 9l10-6 10 6-10 6zM6 12v5l6 4 6-4v-5M22 9v8'],
 ['Vertragsanalyse · Beratung','pipeline.webp','pipeline-preview.mp4','M4 5h16v16H4zM8 5V2h8v3M4 11h16M10 11v3h4v-3'],
 ['Akquise · Verhandlung','knowledge.webp','knowledge-preview.mp4','M3 4h18v13H9l-6 4zM8 9h8M8 12h5'],
 ['Bestellungen · Bestand','serum-001.jpg',null,'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 5l8 5'],
 ['Produktvergleich · Bedarf','dk-hamburg.webp',null,'M3 3h18v14H3zM8 21h8M12 17v4M8 11l3 3 5-6']
]
if(points.length!==chapters.length)return
const rail=document.createElement('div')
rail.className='rail35'
rail.setAttribute('role','group')
rail.setAttribute('aria-label','Direkt zur beruflichen Station')
cv.querySelector('.pathStrip').after(rail)
const clips=new Set()
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const motion=()=>clips.forEach(v=>{
 if(!document.hidden&&!reduce.matches&&!navigator.connection?.saveData&&!document.body.classList.contains('paused'))v.play().catch(()=>{})
 else v.pause()
})
const watch=new IntersectionObserver(events=>{for(const e of events){if(e.isIntersecting)clips.add(e.target);else{clips.delete(e.target);e.target.pause()}}motion()},{threshold:.45})
function mark(n){Array.from(rail.children).forEach((a,i)=>i===n?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'))}
points.forEach((card,i)=>{
 const [tools,poster,src,path]=chapters[i]
 const label=card.querySelector('.role25').textContent
 const badge='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'
 const link=document.createElement('a')
 card.id='station-'+(i+1)
 card.tabIndex=-1
 card.classList.add('item35')
 link.href='#'+card.id
 link.innerHTML=badge+'<span>'+label+'</span>'
 rail.append(link)
 const stamp=card.querySelector('small')
 stamp.insertAdjacentHTML('afterbegin','<span aria-hidden="true" class="stamp35">'+badge+'0'+(i+1)+'</span>')
 const proof=card.querySelector('.bridge26')
 const body=card.querySelector('div')
 body.after(proof)
 body.insertAdjacentHTML('beforeend','<div class="skill35">'+tools.split(' · ').map(t=>'<span>'+t+'</span>').join('')+'</div>')
 const visual=document.createElement(src?'video':'img')
 visual.className='demo35'
 visual.setAttribute('aria-hidden','true')
 if(src){visual.muted=true;visual.loop=true;visual.playsInline=true;visual.preload='none';visual.poster=poster;visual.src=src;watch.observe(visual)}
 else{visual.alt='';visual.loading='lazy';visual.src=poster}
 proof.prepend(visual)
 proof.querySelector('span').insertAdjacentHTML('beforebegin','<b>Heutige Arbeitsprobe</b>')
})
mark(0)
const observer=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)mark(points.indexOf(e.target))},{rootMargin:'-26% 0px -55%'})
points.forEach(a=>observer.observe(a))
document.addEventListener('visibilitychange',motion)
window.addEventListener('jr-motion',motion)
reduce.addEventListener('change',motion)
})()