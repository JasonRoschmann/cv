(()=>{
const buttons=[...document.querySelectorAll('.proof23 button')]
const media=matchMedia('(prefers-reduced-motion: reduce)')
const sync=()=>buttons.forEach(btn=>{
 const box=document.getElementById(btn.getAttribute('aria-controls')),img=box.querySelector('img')
 img.dataset.poster ||= img.getAttribute('src')
 const play=!box.hidden&&!document.hidden&&!media.matches&&!document.body.classList.contains('paused')&&!navigator.connection?.saveData
 const src=play?img.dataset.gif:img.dataset.poster
 if(img.getAttribute('src')!==src)img.src=src
})
buttons.forEach(btn=>btn.addEventListener('click',()=>{
 const open=btn.getAttribute('aria-expanded')==='false'
 buttons.forEach(b=>{
 const active=open&&btn===b
 b.setAttribute('aria-expanded',String(active))
 document.getElementById(b.getAttribute('aria-controls')).hidden=!active
 })
 sync()
}))
window.addEventListener('jr-motion',sync)
document.addEventListener('visibilitychange',sync)
media.addEventListener('change',sync)
const thumbs=document.querySelectorAll('.choices button')
document.querySelectorAll('#scene video').forEach((v,i)=>v.addEventListener('timeupdate',()=>{
 if(!v.paused&&v.duration&&thumbs[i])thumbs[i].style.setProperty('--played',String(v.currentTime/v.duration))
}))
})();