/* Hand-drawn procedural skyline for the project masthead. */
(()=>{
 const box=document.querySelector('#empire>.intro'),sky=document.createElement('canvas');
 sky.id='horizon20';sky.setAttribute('aria-hidden','true');box.prepend(sky);
 const g=sky.getContext('2d'),rect=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),w,h)};
 let visible=true,timer;
 function paint(){
  const w=sky.width=Math.ceil(box.clientWidth/3),h=sky.height=Math.ceil(box.clientHeight/3);
  const t=document.body.classList.contains('still')?0:Date.now()/850;
  let seed=348;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<6;i++)rect(['#101d36','#203652','#35506b','#725e6a','#ae795d','#f6af65'][i],0,i*h/9,w,h);
  for(let i=0;i<w/3;i++)rect(rand()>.7?'#ffe9b3':'#889bb2',rand()*w,rand()*h*.46,1,1);
  const small=w<260,x=Math.round(w*(small?.80:.395)),y=small?12:Math.floor(h*.51);
  for(let j=-7;j<=7;j++){
   const r=Math.floor(Math.sqrt(54-j*j));rect('#ffdb91',x-11-r,y-4+j,2*r+1,1)
  }
  for(let i=0;i<w;i++){
   rect('#30465c',i,y+4+5*Math.sin(i*.108)+rand()*2,1,h);
   rect('#162835',i,y+11+6*Math.cos(i*.07)+rand()*2,1,h)
  }
  rect('#111b24',x-15,y+6,32,h);
  for(const [a,b,r] of [[-13,1,3],[12,0,3],[1,-5,4],[-6,4,3],[6,5,3]]){
   const u=x+a,v=y+b;
   rect('#101924',u-r,v,r*2+1,h);rect('#604842',u-r,v,1,15);
   for(let j=0;j<=r;j++)rect('#151c29',u-j,v-2*r+2*j,2*j+1,2);
   for(let j=0;j<3;j++)rect(Math.sin(t*2+a+j)>.6?'#ffcd68':'#cd7939',u-1,v+2+j*4,1,2)
  }
  for(let i=0;i<w;i+=3){
   const v=y+9+Math.abs(i-x)*.12+rand()*5;
   for(let j=0;j<5;j++)rect('#09161f',i-j,v+2*j,1+2*j,3);
   rect('#09161f',i,v,1,h)
  }
  for(let i=0;i<17;i++)rect('#ffd778',x+rand()*84-42+2*Math.cos(t+i),y+rand()*25+Math.sin(t+i)*3,1,1)
 }
 function update(){
  clearInterval(timer);paint();
  if(visible&&!document.hidden&&!document.body.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(paint,180)
 }
 new ResizeObserver(update).observe(box);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()}).observe(box);
 new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['class']});
 document.addEventListener('visibilitychange',update);update()
})();