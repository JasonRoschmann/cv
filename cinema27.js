(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const clips=[
['z8Z_b-SdzVk','Annihilator Quest','Antica · Haxnoto','Haxnoto und sein Team treffen auf Dämonen und Feuerelementare. Bei meinen Questtests für Empire interessierte mich vor allem, ob der Weg zum Ziel auf jeder Ebene tatsächlich begehbar ist.'],
['1KR3ZNZhdzE','Rookgaard','Nubzenho · Tibia 7.4','Die Aufnahme zeigt Rookgaard aus Spielerperspektive. Im Bereich Empire kannst du denselben Ort auf der Referenzkarte untersuchen und die Verteilung der Spawn-Gruppen über die Ebenen vergleichen.'],
['wrByEmydqCA','Cyclops','Nova · Sharewina','Sharewina ist auf Nova unterwegs nach Thais. Im Atlas kannst du prüfen, wie sich die Umgebung von Thais und Rookgaard im gleichen Suchradius unterscheidet.']]
const play=q('#play24'),player=play.parentElement,still=q('#still27')
let current=0
function stop(){if(!player.contains(play))player.replaceChildren(play)}
function select(i){
 stop();current=i;const [id,title,world,desc]=clips[i]
 q('#name27').textContent=title;q('#world27').textContent=world;q('#info27').textContent=desc
 q('#url27').href='https://www.youtube.com/watch?v='+id
 q('#counter27').textContent='0'+(i+1)+' / 03'
 still.hidden=false;still.onerror=()=>still.hidden=true;still.src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg'
 play.setAttribute('aria-label',title+' auf YouTube laden')
 all('#clips27 button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
}
clips.forEach(([id,title,world],i)=>{
 const btn=document.createElement('button')
 btn.innerHTML='<img referrerpolicy="no-referrer" alt="" src="https://i.ytimg.com/vi/'+id+'/mqdefault.jpg"><span><strong>'+title+'</strong><small>'+world+'</small></span>'
 btn.querySelector('img').onerror=e=>e.target.hidden=true
 btn.onclick=()=>select(i);q('#clips27').append(btn)
})
select(0)
play.onclick=()=>{
 const frame=document.createElement('iframe')
 frame.title=clips[current][1]+' · TibiCam'
 frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
 frame.referrerPolicy='strict-origin-when-cross-origin'
 frame.src='https://www.youtube-nocookie.com/embed/'+clips[current][0]+'?autoplay=1&playsinline=1&rel=0'
 const close=document.createElement('button');close.className='close24';close.textContent='Video schließen ×';close.onclick=()=>{stop();play.focus({preventScroll:true})}
 player.replaceChildren(frame,close);close.focus({preventScroll:true})
}
const sections=all('#empire>section'),intro=q('#empire>.intro'),nav=all('#explorer a')
function view(){
 const key=location.hash.slice(1),target=document.getElementById(key),section=target?.closest('section')
 let id=section?.id||'cinema27'
 if(id==='quest')id='atlas10'
 if(id!=='cinema27')stop()
 if(id!=='gate'&&q('#viewer15.big'))q('#expand16').click()
 if(id!=='gate')q('#video16 iframe')?.remove()
 if(id!=='trailer12')q('#film').replaceChildren()
 for(const s of sections)s.hidden=s.id!==id&&!(id==='atlas10'&&s.id==='quest')
 intro.hidden=id!=='cinema27'&&id!=='gate'
 nav.forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 q('#pin18').hidden=id!=='gate'
 if(id==='trailer12')q('#trailer12 details').open=true
 requestAnimationFrame(()=>{if(target&&target!==section&&target!==intro)target.scrollIntoView({block:'start'});else window.scrollTo({top:0,behavior:'instant'})})
}
window.addEventListener('hashchange',view);view()
const motion=()=>{q('.data27 img').src=document.body.classList.contains('still')?'field27.png':'field27.gif';q('.rad27 img').src=document.body.classList.contains('still')?'radar19.png':'radar19.gif'}
new MutationObserver(motion).observe(document.body,{attributes:true,attributeFilter:['class']});motion()
})()