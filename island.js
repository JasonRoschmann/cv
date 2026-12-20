customElements.define('server-island',class extends HTMLElement{
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>
  :host{display:block;color:white;font:14px/1.5 Inter,Arial,sans-serif;container-type:inline-size}
  section{background:#10141e;border:1px solid #ffffff26;border-radius:20px;overflow:hidden}
  canvas{width:100%;display:block;aspect-ratio:1100/690}
  header,footer{display:flex;align-items:center;justify-content:space-between;padding:15px 4%;gap:10px;flex-wrap:wrap}
  header{font:12px monospace;letter-spacing:.07em;text-transform:uppercase;background:#0b0f21}
  header span{color:#acfdf4}footer{border-top:1px solid #fff2}
  button{font:600 14px Inter,Arial;color:#10141e;background:#e1ff52;border:0;border-radius:28px;min-height:44px;padding:10px 18px;cursor:pointer}
  button:last-child{background:#ffffff12;color:white}button:hover{filter:brightness(.88)}
  button:focus-visible{outline:2px solid white;outline-offset:3px}
  p{margin:0;flex:1 0 220px}small{color:#b6c4da;display:block;margin:0 4% 18px}
  @container(max-width:520px){header{font-size:10px}p{flex-basis:100%}button{font-size:13px}}
  </style><section><header><span>✦ Interaktive Illustration</span>Quest / Wegsuche</header>
  <canvas width="1100" height="690" role="img" aria-label="Zwei schwebende Inseln mit einer Brücke zwischen einem magischen Portal und einem goldenen Kristall"></canvas>
  <footer><p role="status"></p><button>Brücke sperren</button><button>Pause</button></footer>
  <small>Vom Portal zum Kristall. Eine Breitensuche prüft nach jeder Änderung alle begehbaren Nachbarfelder in vier Richtungen. Die Lichtspur zeigt den kürzesten Weg.</small></section>`;
  const c=root.querySelector('canvas'),out=c.getContext('2d'),[bridge,pause]=root.querySelectorAll('button'),pref=matchMedia('(prefers-reduced-motion: reduce)');
  const layer=document.createElement('canvas');layer.width=1100;layer.height=690;
  let g=layer.getContext('2d'),seed=123,blocked=false,run=!pref.matches,visible=false,raf,last=0,t=0,path=[],visited=[],torches=[];
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  const poly=(pts,color,edge)=>{
   g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=color;g.fill();
   if(edge){g.lineWidth=1;g.strokeStyle=edge;g.stroke()}
  };
  const oval=(x,y,w,h,color)=>{g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fillStyle=color;g.fill()};
  const glow=(x,y,r,col)=>{const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,col);a.addColorStop(1,'transparent');oval(x,y,r,r,a)};
  const pos=(i,j)=>[515+44*(i-j),138+21*(i+j)];
  const tile=(x,y,w,h,col)=>poly([[x-w,y],[x,y-h],[x+w,y],[x,y+h]],col);
  function block(x,y,w,h,d,top,left,right){
   poly([[x-w,y],[x,y+h],[x,y+h+d],[x-w,y+d]],left);
   poly([[x+w,y],[x,y+h],[x,y+h+d],[x+w,y+d]],right);
   tile(x,y,w,h,top);
  }
  const map=new Map(),key=(i,j)=>i+','+j;
  for(let i=0;i<13;i++)for(let j=0;j<10;j++){
   const a=(i-2.5)**2/11+(j-5)**2/22,b=(i-10)**2/8+(j-4)**2/14;
   if(a<1||b<1||j===5&&i>=5&&i<=9)map.set(key(i,j),[i,j]);
  }
  const trees=[[0,3],[0,6],[1,8],[2,9],[3,8],[5,7],[4,2],[5,3],[8,3],[9,1],[11,2],[12,3],[11,6],[10,7],[8,6]];
  const obstacles=new Set([...trees,[2,3],[2,2],[3,3],[3,2],[4,5],[9,5],[9,6]].map(v=>key(...v)));
  const start='1,6',goal='11,4';
  function solve(){
   const queue=[start],prev=new Map([[start,null]]);
   for(let h=0;h<queue.length;h++){
    const current=queue[h];if(current===goal)break;
    const [i,j]=map.get(current);
    for(const [a,b] of [[i+1,j],[i,j-1],[i,j+1],[i-1,j]]){
     const n=key(a,b);
     if(!map.has(n)||prev.has(n)||obstacles.has(n)||blocked&&n==='6,5')continue;
     prev.set(n,current);queue.push(n);
    }
   }
   path=[];visited=queue.map(k=>pos(...map.get(k)));
   if(prev.has(goal))for(let k=goal;k;k=prev.get(k))path.unshift(pos(...map.get(k)));
   root.querySelector('p').textContent=path.length?'Kristall erreichbar · '+(path.length-1)+' Schritte':'Weg gesperrt · '+visited.length+' Felder erreichbar';
   bridge.textContent=blocked?'Brücke öffnen':'Brücke sperren';
  }
  function tree(x,y,s){
   oval(x,y,23*s,10*s,'#09253180');
   g.fillStyle='#653943';g.fillRect(x-4*s,y-27*s,8*s,28*s);
   for(let k=0;k<4;k++){
    const w=(25-k*4)*s,b=y-(13+k*14)*s,a=b-37*s;
    poly([[x-w,b],[x,a],[x+2,b+6]],['#135264','#1b7872','#2e9c78','#6ed58a'][k]);
    poly([[x+w,b],[x,a],[x+2,b+6]],['#102d48','#164554','#176061','#269373'][k]);
    poly([[x-w,b],[x,a],[x-w*.49,b-6]],'#a2f59a63');
   }
  }
  function tower(x,y,s){
   g.save();g.translate(x,y);g.scale(s,s);
   oval(2,0,66,23,'#0e203e80');
   for(let k=0;k<9;k++){
    const w=k===0||k>6?54:45;
    block(0,-k*14-14,w,w*.44,14,k%2?'#aab5cd':'#ced8ed',k%2?'#8891b3':'#7887aa',k%2?'#454567':'#535578');
    g.fillStyle='#18214454';g.fillRect(-18-(k%2)*18,-k*14-7+(k%2)*7,2,13);
   }
   for(let a of [-26,23]){
    g.fillStyle='#161939';g.fillRect(a-5,-76,11,29);g.fillStyle='#ffcb73';g.fillRect(a-2,-72,5,21);glow(a,-62,21,'#ffaa44aa');
   }
   for(let k=0;k<5;k++){
    let w=65-k*11,b=-119-k*17;
    poly([[-w,b],[0,b-38],[0,b+w*.38]],k%2?'#5668cb':'#507ad6');
    poly([[w,b],[0,b-38],[0,b+w*.38]],'#292e75');
    poly([[-w,b],[0,b+w*.38],[w,b],[0,b+w*.38+4]],'#131a4c');
   }
   g.fillStyle='#f8cd76';g.fillRect(-2,-258,4,43);oval(0,-258,4,4,'#ffe68d');g.restore();
  }
  function build(){
   seed=123;g=layer.getContext('2d');torches=[];
   const sky=g.createLinearGradient(0,0,0,690);sky.addColorStop(0,'#0b0f21');sky.addColorStop(.58,'#303665');sky.addColorStop(1,'#0b1128');g.fillStyle=sky;g.fillRect(0,0,1100,690);
   glow(710,212,340,'#8754ef80');glow(255,305,330,'#219ba670');
   for(let i=0;i<330;i++)oval(rnd()*1100,rnd()*690,rnd()*1.7,1,'#c7e9ff91');
   glow(853,101,96,'#bbceff70');oval(853,101,43,43,'#e2eeff');oval(869,89,41,41,'#292657');
   for(const [x,y,s] of [[80,157,.6],[1005,316,.8],[220,570,.45],[912,571,.5]]){
    block(x,y,55*s,24*s,22*s,'#36697a','#384673','#18294d');
    poly([[x-55*s,y+22*s],[x,y+95*s],[x+55*s,y+22*s],[x,y+46*s]],'#1b2342');
    tree(x,y,s);
   }
   const sorted=[...map.values()].sort(([i,j],[a,b])=>i+j-a-b);
   for(const [i,j] of sorted){
    const [x,y]=pos(i,j);
    if(i===6||i===7)continue;
    const d=50+rnd()*81;
    poly([[x-44,y+30],[x-8+rnd()*24,y+d+24],[x+44,y+30]],'#171b35');
    for(let k=0;k<4;k++)block(x,y+12+k*(d-12)/4,44,21,(d-12)/4+1,'#262444',['#4c5076','#3f4068','#37335a','#242842'][k],['#323358','#272448','#202343','#161b37'][k]);
    block(x,y,44,21,15,['#437f67','#4f9374','#50886b','#38786c'][Math.floor(rnd()*4)],'#284f50','#1d3c47');
    for(let k=0;k<11;k++)oval(x+(rnd()-.5)*43,y+(rnd()-.5)*19,rnd()*3,1.3,'#cef47462');
   }
   for(let n=0;n<12;n++){
    if(blocked&&n>=2&&n<=6)continue;
    const [x,y]=pos(5.5+(n+.5)/6,5);
    poly([[x-34,y+13],[x+24,y-15],[x+34,y-11],[x-24,y+17]],n%2?'#ca8961':'#9b6150','#643843');
   }
   for(let i of [5.4,7.6])for(let j of [4.57,5.43]){
    const [x,y]=pos(i,j);block(x,y-33,6,3,33,'#f8cb78','#925137','#563536');torches.push([x,y-35]);
   }
   const [tx,ty]=pos(2.5,2.5);
   tower(tx+55,ty-15,.59);tower(tx,ty,.89);
   for(const [i,j] of trees)tree(...pos(i,j),.6+rnd()*.55);
  }
  function draw(){
   g=out;g.drawImage(layer,0,0);
   for(let k=0;k<6;k++){
    const x=(k*293+t*9)%1400-150,y=[93,550,140,623,200,600][k];
    for(let i=0;i<6;i++)oval(x+i*21,y+9*Math.sin(i),58,12+i,'#cadcff0b');
   }
   const [tx,ty]=pos(2.5,2.5);
   for(const [x,y,s] of [[tx,ty-229,.89],[tx+55,ty-167,.59]]){
    const a=6*Math.sin(t*3);
    poly([[x,y],[x+61*s,y+6+a],[x+44*s,y+15+a],[x+60*s,y+27+a],[x,y+22*s]],'#ff496c');
    poly([[x+7,y+6],[x+16,y+12],[x+7,y+17]],'#ffe384');
   }
   const [wx,wy]=pos(4,8);
   for(let i=0;i<18;i++){
    const x=wx-35+i*2.35,y=wy+6+i*1.1;
    const grad=g.createLinearGradient(0,y,0,y+179);grad.addColorStop(0,i%3?'#3dcddf':'#a9fffd');grad.addColorStop(1,'#47a9ff00');
    g.fillStyle=grad;g.fillRect(x,y,2.6,179);
    g.fillStyle='#ccffff9e';g.fillRect(x,y+(i*43+t*88)%145,1.6,9);
   }
   glow(wx-15,wy+95,90,'#39dfff52');
   for(const [x,y] of torches){
    glow(x,y,34,'#ffb229bf');oval(x,y-4,5,8+2*Math.cos(t*9+x),'#ff7623');oval(x,y-3,3,5,'#fff291');
   }
   if(!path.length)for(const [x,y] of visited)tile(x,y,6,3,'#ffbd8599');
   const [px,py]=pos(1,6);
   glow(px,py-37,91,'#58eeffae');
   oval(px,py-38,35,48,'#292453');oval(px,py-38,30,43,'#53ffef');oval(px,py-38,26,39,'#146acb');
   for(let k=0;k<18;k++){
    const a=t*1.6+k*2.4,r=(k+1)/18;
    oval(px+23*r*Math.cos(a),py-38+35*r*Math.sin(a),3,4,'#a4fff7');
   }
   const [gx,gy]=pos(11,4),h=gy-46+5*Math.sin(t*2);
   block(gx,gy-12,31,15,12,'#af9ab6','#635d86','#4a466b');
   glow(gx,h,74,'#ffcb47c9');
   poly([[gx,h-32],[gx-18,h],[gx,h+27],[gx+18,h]],'#ffbd2d');
   poly([[gx,h-32],[gx-18,h],[gx+2,h+6]],'#ffffc0');
   poly([[gx,h+27],[gx+18,h],[gx+2,h+6]],'#ec6827');
   if(path.length){
    g.beginPath();path.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
    g.strokeStyle='#e1ff52';g.lineWidth=4;g.setLineDash([8,6]);g.lineDashOffset=-t*22;g.stroke();g.setLineDash([]);
    for(const [x,y] of path)oval(x,y,5,4,'#f9ffac');
    const on=t*2.1%(path.length-1),k=Math.floor(on),v=on-k,x=path[k][0]*(1-v)+path[k+1][0]*v,y=path[k][1]*(1-v)+path[k+1][1]*v;
    glow(x,y,28,'#edff42');oval(x,y,7,7,'white');
   }else{
    const [x,y]=pos(6,5);oval(x,y,20,20,'#eb3857');g.fillStyle='white';g.fillRect(x-12,y-3,24,6);
   }
  }
  function tick(now){
   if(now-last>39){t+=Math.min(.08,(now-last)/1000);last=now;draw()}
   raf=requestAnimationFrame(tick);
  }
  function sync(){
   cancelAnimationFrame(raf);pause.textContent=run?'Pause':'Abspielen';draw();
   if(visible&&run)raf=requestAnimationFrame(tick);
  }
  bridge.onclick=()=>{blocked=!blocked;solve();build();draw()};
  pause.onclick=()=>{run=!run;sync()};
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()});
  const motion=e=>{run=e.type==='jr-motion'?e.detail:!pref.matches;sync()};
  this.attach=()=>{observer.observe(c);window.addEventListener('jr-motion',motion);pref.addEventListener('change',motion)};
  this.detach=()=>{observer.disconnect();cancelAnimationFrame(raf);window.removeEventListener('jr-motion',motion);pref.removeEventListener('change',motion)};
  solve();build();sync();
 }
 connectedCallback(){this.attach()}
 disconnectedCallback(){this.detach()}
});

