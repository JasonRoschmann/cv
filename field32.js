(()=>{
const q=s=>document.getElementById(s),region=q('town32'),type=q('species32'),canvas=q('canvas32'),g=canvas.getContext('2d')
const root=q('bestiary32'),icon=q('fieldIcon32')
const motion=()=>{icon.src=document.body.classList.contains('still')?'field32.png':'field32.gif'}
motion();new MutationObserver(motion).observe(document.body,{attributes:true,attributeFilter:['class']})
let towns,layer=null
const opt=(label,value)=>new Option(label,value)
const button=(name,count,selected,pct,fn)=>{
 const b=document.createElement('button'),v=document.createElement('span')
 b.type='button';b.textContent=name;v.textContent=count;b.append(v);b.setAttribute('aria-pressed',String(selected));b.style.setProperty('--value',pct+'%');b.onclick=fn;return b
}
function draw(){
 const [town,x,y,groups]=towns[+region.value]
 const [name,all]=groups[+type.value]
 const points=all.filter(p=>layer===null||p[2]===layer)
 const counts=new Map()
 for(const p of all)counts.set(p[2],(counts.get(p[2])||0)+1)
 q('heading32').textContent=town+' / '+name
 q('amount32').textContent=points.length+' von '+all.length
 q('read32').textContent=(counts.get(7)||0)+' von '+all.length+' Einträgen liegen auf der Oberfläche. Ortsmitte bei X '+x+', Y '+y+'.'
 const levels=q('levels32'),ranks=q('ranks32'),focus=document.activeElement
 const active=levels.contains(focus)?levels:ranks.contains(focus)?ranks:null
 levels.replaceChildren(...[...counts.keys()].sort((a,b)=>a-b).map(z=>button('Z '+z,counts.get(z),layer===z,100*counts.get(z)/all.length,()=>{layer=z;draw()})))
 ranks.replaceChildren(...groups.slice(0,6).map(([m,p],i)=>button(m,p.length,i===+type.value,100*p.length/groups[0][1].length,()=>{type.value=i;layer=null;draw()})))
 active?.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
 q('reset32').setAttribute('aria-pressed',String(layer===null))
 const radius=Math.max(84,...all.map(([dx,dy])=>Math.hypot(dx,dy)+3)),u=250/radius
 g.clearRect(0,0,540,540)
 g.lineWidth=1;g.strokeStyle='#43515d88'
 for(let i=-80;i<=80;i+=10){const t=270+u*i;g.beginPath();g.moveTo(t,10);g.lineTo(t,530);g.moveTo(10,t);g.lineTo(530,t);g.stroke()}
 for(const r of [20,40,60,80]){g.beginPath();g.arc(270,270,r*u,0,Math.PI*2);g.strokeStyle=r===80?'#b29b6f':'#78848b88';g.stroke()}
 for(const [,pts] of groups)for(const [a,b] of pts){g.fillStyle='#809f9e66';g.fillRect(268+a*u,268+b*u,4,4)}
 for(const [a,b,z] of points){const px=Math.round(270+a*u),py=Math.round(270+b*u);g.fillStyle='#071118';g.fillRect(px-6,py-6,12,12);g.fillStyle=z===7?'#ffc459':'#79cfff';g.fillRect(px-4,py-4,8,8);g.fillStyle='#fff';g.fillRect(px-3,py-3,3,3)}
 g.fillStyle='#e7e4c8';g.fillRect(263,269,15,2);g.fillRect(269,263,2,15)
}
function change(){
 const groups=towns[+region.value][3]
 type.replaceChildren(...groups.map(([name,p],i)=>opt(name+' ('+p.length+')',i)))
 layer=null;draw()
}
region.onchange=change;type.onchange=q('reset32').onclick=()=>{layer=null;draw()}
fetch('fauna32.json').then(r=>r.json()).then(data=>{towns=data;region.replaceChildren(...data.map(([name],i)=>opt(name,i)));change()}).catch(()=>{q('read32').textContent='Ortsdaten nicht verfügbar. Öffne den Atlas im Menü.'})
})()