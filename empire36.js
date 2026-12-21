;(()=>{
const q=s=>document.querySelector(s),frame=q('#art28'),pic=q('#image28'),keys=q('#keys28')
if(!frame||!pic||!keys)return
const book=document.createElement('a')
book.id='codex36'
book.href='#journal'
frame.append(book)
const entries=[
 ['Dialogprüfung','11','Korrekturen','9 NPCs geprüft','Schlüsselwort und Antwort','#ffcc64','00333333333300/03222222222230/32211111111223/32133333333123/32111111111123/32133333311123/32111111111123/03222222222230/00333223333300/00003230000000/00003300000000'],
 ['Kartenscan','6.333','interaktive Objekte','3 Städte','Rund 194.000 Felder','#6aeed0','00000300000300/00333233033230/03211211321123/32111233121123/32133231121123/32213211123323/32111211321123/32111213121123/32111231121123/03233211123330/00300333330000'],
 ['Questtest','13 / 14','Platzierungen zurückgenommen','Rookgaard','Kein Zugang zur Höhle','#ff945f','00003333330000/00332222223300/03221133112230/03211222211230/32112211221123/32121000012123/32210000001223/31210000001213/32110000001123/32210000001223/33220000002233'],
 ['NPC-Dialoge','9','NPCs geprüft','11 Korrekturen','Antworten im Kontext','#b99bff','00000033000000/03000322300030/32303211230323/32232111123223/32111111111123/03211233211230/03212322321230/03211233211230/00322222222300/00333333333300/00322222222300'],
 ['Wegsuche','93.961','erreichbare Felder','6 Ebenen','15 mögliche Verstecke','#78caff','00000033330000/00000322230000/00000321230000/00000321133000/00033321112300/00322111112300/00321111233000/00321113230000/00321132230000/00322233300000/00333300000000'],
 ['Beuteprüfung','10','Beutetabellen','Fund beim Drachen','Life Crystal','#ff727c','00003333330000/00032322223000/00322321112300/03222321111230/32222321111123/03222321111230/00322321112300/00032321123000/00003221230000/00000322300000/00000033000000']
]
function sync(){
 const index=[...keys.children].findIndex(x=>x.getAttribute('aria-pressed')==='true')
 if(index<0)return
 entries.forEach(([title,total,label,a,b,tone,rows],n)=>{
 const paths=['','','','']
 rows.split('/').forEach((row,y)=>[...row].forEach((cell,x)=>{if(cell!=='0')paths[cell]+='M'+x+' '+y+'h1v1h-1Z'}))
 const glyph='<svg aria-hidden="true" viewBox="0 0 14 11" shape-rendering="crispEdges"><path fill="#fff5c6" d="'+paths[3]+'"/><path fill="'+tone+'" d="'+paths[2]+'"/><path fill="'+tone+'" opacity=".46" d="'+paths[1]+'"/></svg>'
 const key=keys.children[n];if(!key)return
 if(!key.querySelector('.badge37')){
 const icon=document.createElement('span');icon.className='badge37';icon.innerHTML=glyph;key.prepend(icon)
 }
 if(n!==index)return
 book.style.setProperty('--ink36',tone)
 book.innerHTML='<div class="section36">EMPIRE　/　TESTARCHIV　0'+(index+1)+'</div><div class="body36"><div class="gem36">'+glyph+'</div><div><span>'+title+'</span><strong>'+total+'</strong><span>'+label+'</span></div></div><div class="lines36">'+a+'<br>'+b+'</div><div class="link36">Testbericht lesen ↗</div>'
 })
}
book.onclick=()=>q('#open28').onclick?.()
new MutationObserver(sync).observe(keys,{subtree:true,attributes:true,attributeFilter:['aria-pressed']})
sync()
})()