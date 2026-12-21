(()=>{
const book=document.querySelector('.photobook42')
const slides=[...book.querySelectorAll('img')],caption=book.querySelector('span')
const names=['Habana Cocoa','Duftöl im Detail','Das DK-Siegel']
let n=0
function step(delta){
 slides[n].hidden=true
 n=(n+delta+slides.length)%slides.length
 slides[n].hidden=false
 caption.textContent='0'+(n+1)+' / 03　'+names[n]
}
book.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>step(i?1:-1))
let start
book.addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true})
book.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-start;if(Math.abs(d)>58)step(d<0?1:-1)},{passive:true})
})()