(()=>{
const play=document.getElementById('play24'),player=play.parentElement
play.onclick=()=>{
const frame=document.createElement('iframe')
frame.title='The Annihilator Quest auf Antica • TibiCam'
frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
frame.referrerPolicy='strict-origin-when-cross-origin'
frame.src='https://www.youtube-nocookie.com/embed/z8Z_b-SdzVk?autoplay=1&playsinline=1&rel=0'
const close=document.createElement('button')
close.textContent='Video schließen ×'
close.className='close24'
close.onclick=()=>{player.replaceChildren(play);play.focus({preventScroll:true})}
player.replaceChildren(frame,close)
close.focus({preventScroll:true})
}
})()