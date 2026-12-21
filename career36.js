;(()=>{
const cv=document.getElementById('werdegang')
if(!cv||cv.querySelector('.rail35'))return
const points=[...cv.querySelectorAll(':scope>article')]
const chapters=[
 ['Shopify · Liquid · KI','M3 5h18v12H3zM8 21h8M12 17v4M9 8l-3 3 3 3M15 8l3 3-3 3'],
 ['React · Git · Docker','M2 9l10-6 10 6-10 6zM6 12v5l6 4 6-4v-5M22 9v8'],
 ['Vertragsanalyse · Beratung','M4 5h16v16H4zM8 5V2h8v3M4 11h16M10 11v3h4v-3'],
 ['Akquise · Verhandlung','M3 4h18v13H9l-6 4zM8 9h8M8 12h5'],
 ['Bestellungen · Bestand','M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 5l8 5'],
 ['Produktvergleich · Bedarf','M3 3h18v14H3zM8 21h8M12 17v4M8 11l3 3 5-6']
]
if(points.length!==chapters.length)return
const rail=document.createElement('div')
rail.className='rail35'
rail.setAttribute('role','group')
rail.setAttribute('aria-label','Direkt zur beruflichen Station')
cv.querySelector('.pathStrip').after(rail)
function mark(n){Array.from(rail.children).forEach((a,i)=>i===n?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'))}
points.forEach((card,i)=>{
 const [tools,path]=chapters[i]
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
  const body=card.querySelector('div')
 
 body.insertAdjacentHTML('beforeend','<div class="skill35">'+tools.split(' · ').map(t=>'<span>'+t+'</span>').join('')+'</div>')
 const drawings=[
 ['Webentwicklung','Vom Briefing zur Website','<rect x="30" y="13" width="151" height="85" rx="6"/><path d="M30 30h151M40 21h2m5 0h2m5 0h2M42 43h49v42H42zM101 44h48m-48 11h34m-34 11h26"/><rect x="161" y="42" width="39" height="65" rx="5" fill="#121e27"/><path class="ink36" d="M168 56h24v22h-24zM168 87h17m-8 12h6"/>'],
 ['Teamarbeit','Code im Team zusammenführen','<path d="M25 25h42v58h50m-50-58h73v58h61"/><g fill="#17252d"><circle cx="25" cy="25" r="7"/><circle cx="67" cy="25" r="7"/><circle cx="140" cy="25" r="7"/><circle cx="201" cy="83" r="7"/></g><path class="ink36" d="M67 25v38q0 20 20 20h53m-11-11 11 11-11 11M103 35l-9 10 9 10m12-20 9 10-9 10"/>'],
 ['Vertragsanalyse','Strom, Gas und Internet abgleichen','<path d="M36 21h52l14 14v65H36zM88 21v14h14M48 47h38m-38 13h38m-38 13h19M125 23h62v77h-62zM138 39h35m-35 12h35m-35 12h18"/><path class="ink36" d="m67 13-14 20h10l-3 10 17-21H65l2-9m19 70 9 9 19-25m28 11 9 9 19-20"/>'],
 ['Außendienst','Bedarf klären und Tarife vergleichen','<path d="M21 57 65 21l44 36m-78-7v47h66V50M51 97V67h25v30M124 17h79v47h-48l-17 13V64h-14zM138 31h52m-52 10h34"/><path class="ink36" d="M69 82h2m75 7 11 10 24-25"/>'],
 ['Bestellabwicklung','Bestand und Lieferbarkeit prüfen','<path d="m24 37 44-21 45 21v42l-45 23-44-23zm0 0 44 21 45-21M68 58v44m-23-75 45 21v19M131 26h66v70h-66zM155 45h28m-28 17h28m-28 17h28"/><path class="ink36" d="m137 43 4 4 8-9m-12 22 4 4 8-9m-12 22 4 4 8-9"/>'],
 ['Verkaufsberatung','Geräte nach dem Einsatz vergleichen','<rect x="17" y="28" width="79" height="53" rx="4"/><rect x="125" y="17" width="87" height="64" rx="4"/><path d="M56 81v12m-18 0h36m94-12v12m-19 0h38M26 70h61m47 0h69"/><path class="ink36" d="m31 58 16-14 12 10 15-11 9 8m62-3 12 11 26-28"/>']
 ]
 const [,caption,art]=drawings[i]
 const fig=document.createElement('figure');fig.className='job36'
 fig.innerHTML='<svg aria-hidden="true" viewBox="0 0 228 116" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" fill="none">'+art+'</svg><figcaption>'+caption+'</figcaption>'
 card.append(fig)
})
mark(0)
const observer=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)mark(points.indexOf(e.target))},{rootMargin:'-26% 0px -55%'})
points.forEach(a=>observer.observe(a))
})()