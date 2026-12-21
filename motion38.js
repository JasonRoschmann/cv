(()=>{
const slides=[...document.querySelectorAll('#scene .hero38')]
const media=matchMedia('(prefers-reduced-motion: reduce)')
for(const img of slides)img.dataset.poster=img.getAttribute('src')
function sync(){
 const animate=!document.hidden&&!media.matches&&!navigator.connection?.saveData&&!document.body.classList.contains('paused')
 for(const img of slides){
 const src=animate&&!img.parentElement.hidden?img.dataset.active:img.dataset.poster
 if(img.getAttribute('src')!==src)img.src=src
 }
}
new MutationObserver(sync).observe(document.querySelector('#scene'),{subtree:true,attributes:true,attributeFilter:['hidden']})
document.addEventListener('visibilitychange',sync);window.addEventListener('jr-motion',sync);media.addEventListener('change',sync);sync()
})()