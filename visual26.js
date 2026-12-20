(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const hero=q('.portal')
if(hero){
 const cards=all('#scene .feature'),thumbs=all('.choices button')
 const labels=['Shopify','Vertrieb','Wissen','AtopicV','Studio','Club']
 thumbs.forEach((b,i)=>{const label=document.createElement('span');label.textContent=labels[i];label.className='shot26';b.append(label)})
 const back=document.createElement('div');back.className='aura26';back.setAttribute('aria-hidden','true');hero.prepend(back)
 const sync=()=>{const v=cards.find(a=>!a.hidden)?.querySelector('video');if(v&&back.dataset.src!==v.poster){back.dataset.src=v.poster;back.style.backgroundImage='url("'+v.poster+'")'}}
 new MutationObserver(sync).observe(q('#scene'),{attributes:true,subtree:true,attributeFilter:['hidden']});sync()
 let start=null,ignore=false
 const scene=q('#scene')
 scene.addEventListener('touchstart',e=>{ignore=false;start=e.touches.length===1?e.touches[0]:null},{passive:true})
 scene.addEventListener('touchend',e=>{if(!start||e.touches.length)return;const t=e.changedTouches[0],x=t.clientX-start.clientX,y=t.clientY-start.clientY;start=null;if(Math.abs(x)>46&&Math.abs(x)>1.7*Math.abs(y)){ignore=true;q(x<0?'#nextFeature':'#prevFeature').click();setTimeout(()=>ignore=false,400)}},{passive:true})
 scene.addEventListener('click',e=>{if(ignore){e.preventDefault();e.stopImmediatePropagation()}},true)
}
const hud=q('#town26')
if(hud&&window.territory15){
 const map=q('.window14 img:first-child')
 const update=()=>{
 const index=window.territory15.findIndex(t=>map.alt.startsWith(t[0]+' ·'))
 const [name,x,y,z,total,surface,kinds]=window.territory15[Math.max(0,index)]
 if(hud.dataset.town===name)return
 hud.dataset.town=name
 hud.innerHTML='<strong>'+name+'</strong><span>'+total+' Spawn-Gruppen · Radius 80</span><em><i style="width:'+100*surface/total+'%"></i></em><small>'+surface+' Oberfläche · '+(total-surface)+' andere Ebenen</small>'
 }
 new MutationObserver(update).observe(map,{attributes:true,attributeFilter:['alt']});update()
 q('#back26').onclick=()=>q('#prev16').click()
 q('#next26').onclick=()=>q('#next16').click()
}
const entries=all('#werdegang article')
if(entries.length){
 const obs=new IntersectionObserver(rows=>rows.forEach(row=>row.target.classList.toggle('now26',row.isIntersecting)),{rootMargin:'-18% 0px -24% 0px'})
 entries.forEach(a=>obs.observe(a))
}
})();