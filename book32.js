(()=>{const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const sections=all('#empire>section'),intro=q('#empire>.intro'),nav=all('#explorer a')
function view(){
 const key=location.hash.slice(1),target=document.getElementById(key),section=target?.closest('section')
 let id=section?.id||'world28'
 if(id==='quest')id='atlas10'
 if(id!=='gate'&&q('#viewer15.big'))q('#expand16').click()
 for(const s of sections)s.hidden=s.id!==id&&!(id==='atlas10'&&s.id==='quest')
 intro.hidden=id!=='gate'
 nav.forEach(a=>a.classList.toggle('active',a.hash==='#'+(id==='gate'?'world28':id)));nav.forEach(a=>a.hash==='#'+(id==='gate'?'world28':id)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 q('#pin18').hidden=id!=='gate'
 if(id==='trailer12')q('#trailer12 details').open=true
 requestAnimationFrame(()=>{if(target&&target!==section&&target!==intro)target.scrollIntoView({block:'start'});else window.scrollTo({top:0,behavior:'instant'})})
}
window.addEventListener('hashchange',view);view()
})()