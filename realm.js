const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],media=matchMedia('(prefers-reduced-motion: reduce)');
let paused=media.matches;
function sync(){document.body.classList.toggle('still',paused);q('#fx').textContent=paused?'▶ Motion':'Ⅱ Motion';q('#chart13').hidden=paused;q('#chart13').style.display=paused?'none':'block';q('#still13').hidden=!paused}
media.onchange=()=>{paused=media.matches;sync()};q('#fx').onclick=()=>{paused=!paused;sync()};sync();
q('#full').hidden=!document.fullscreenEnabled;q('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{q('#full').hidden=true}};
document.onfullscreenchange=()=>q('#full').textContent=document.fullscreenElement?'Verlassen':'Vollbild';
;(()=>{const towns=[["Rookgaard",32097,32219,7,172,39,["Rat","Spider","Bug"]],["Thais",32369,32241,7,92,32,["Rat","Orc","Minotaur"]],["Carlin",32360,31782,7,73,27,["Bug","Troll","Spider"]],["Kazordoon",32649,31925,11,188,27,["Dwarf Soldier","Dwarf","Rotworm"]],["Ab'Dendriel",32732,31634,7,164,13,["Ghoul","Skeleton","Troll"]],["Edron",33217,31814,8,81,28,["Rotworm","Poison Spider","Deer"]],["Darashia",33213,32454,1,85,15,["Rotworm","Wasp","Scarab"]],["Venore",32957,32076,7,60,5,["Rotworm","Snake","Rat"]],["Ankrahmun",33194,32853,8,364,4,["Mummy","Scarab","Larva"]]],nav=document.querySelector('#towns11'),pin=document.querySelector('.map11 i'),read=document.querySelector('#read11');
towns.forEach(([name,x,y,z,total,surface,kinds])=>{
const btn=document.createElement('button');btn.textContent=name;nav.append(btn);btn.onclick=()=>{
 for(const b of nav.children)b.setAttribute('aria-pressed',btn===b);
 pin.style.left=(x-31800)/16.2+'%';pin.style.top=(y-31350)/16.2+'%';
 read.innerHTML='<strong>'+name+' · '+total+' Gruppen</strong><em style="width:'+total/364*100+'%"></em>'+surface+' an der Oberfläche · '+(total-surface)+' auf anderen Ebenen<br>'+kinds.join(' · ');
 if(!paused)read.querySelector('em').animate([{transform:'scaleX(0)',transformOrigin:'left'},{transform:'scaleX(1)',transformOrigin:'left'}],{duration:320,easing:'ease-out'})
}
});nav.firstChild.click()
})();

q('#nextCity').onclick=()=>{const b=all('#towns11 button');b[(b.findIndex(x=>x.getAttribute('aria-pressed')==='true')+1)%b.length].click()};
q('#ank').onclick=()=>q('#towns11 button:last-child').click();
for(const img of all('.portrait img,.gallery img')){function fail(){img.onerror=null;if(img.closest('.portrait')){img.closest('.portrait').classList.add('maponly');img.src='atlas.webp';img.alt='Tibia 7.4 · Referenzkarte';q('.portrait small').textContent='Tibia 7.4 · Referenzkarte'}else{img.style.display='none';img.nextElementSibling.textContent+=' · bei CipSoft ansehen'}}img.onload=()=>img.closest('.portrait')?.classList.add('ready');img.onerror=fail;if(img.complete){if(img.naturalWidth)img.onload();else fail()}}
function play(id){q('#film').innerHTML='<iframe allow="autoplay; fullscreen" title="CipSoft · Tibia" src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1"></iframe>';q('#film').scrollIntoView({block:'center'})}
q('#watch12').onclick=()=>play('OpAaLT_PTCU');q('#years').onclick=()=>play('-EN7Ou5BtBo');
const links=all('nav a');function highlight(){const active=links.filter(a=>q(a.hash).getBoundingClientRect().top<=150).at(-1)||links[0];links.forEach(a=>a.classList.toggle('active',a===active))}
addEventListener('scroll',highlight,{passive:true});highlight();
{
 const send=document.querySelector('#send8'),loss=document.querySelector('#loss8'),point=document.querySelector('.wirePath i'),log=document.querySelector('.wire8 output');
 send.onclick=async()=>{
  send.disabled=loss.disabled=true;
  const pass=async(reverse)=>{
   const end=point.parentNode.clientWidth-point.clientWidth;
   if(!paused)await point.animate([{transform:'translateX('+(reverse?end:0)+'px)'},{transform:'translateX('+(reverse?0:end)+'px)'}],{duration:620,easing:'ease-in-out'}).finished;
   point.style.transform='translateX('+(reverse?0:end)+'px)';
  };
  log.textContent='Client → Server · '+JSON.stringify({event:'ping',id:1});
  await pass(false);
  if(loss.checked)log.textContent='Keine Antwort · Der Hinweg funktioniert. Prüfe den Rückweg zum Client.';
  else{log.textContent='Server → Client · Antwort gesendet';await pass(true);log.textContent='Antwort bestätigt · '+JSON.stringify({event:'pong',id:1})}
  send.disabled=loss.disabled=false;
 }
}

{
 const box=document.querySelector('.mentor9'),output=box.querySelector('output');
 box.oninput=()=>{
 const [m,a,x]=[...box.querySelectorAll('input')].map(e=>{e.previousElementSibling.textContent=e.value;return +e.value});
 output.textContent=m<50?'Mentor braucht Level 50.':a>30?'Lehrling darf höchstens Level 30 haben.':'+'+Math.floor(x/10)+' EP Gruppenbonus';
 };box.oninput()
}