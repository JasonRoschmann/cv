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
  svg{width:26px;height:26px;vertical-align:middle}canvas{cursor:crosshair;touch-action:manipulation}canvas:focus-visible{outline:2px solid #e1ff52;outline-offset:-3px}a{color:#acfdf4}footer{padding:10px 3%}footer button{padding:9px 13px}output{color:#ffe187}header{letter-spacing:0} </style><section><header><span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M257.375 32.03C139.957 87.197 42.343 247.886 17.5 367.75c71.742 0 124.22 22.845 162.094 63.03l10.47-11.436c-28.06-28.873-64.935-52.446-113.564-75.906 26.142-65.033 66.028-163.458 116.72-169.188 19.835-2.243 41.05 9.735 64.155 43.438 72.33-120.27 141.014 38.54 180.875 125.75-47.687 25.854-84.5 49.463-112.97 78.718l9.25 10.406c37.335-39.758 89.657-64.812 162.72-64.812C467.784 249.384 377.24 90.37 257.375 32.03zm-79.72 243.314c-15.3-.083-26.405 6.436-26.405 16.656 0 12.58 16.834 26.038 37.594 30.063 20.76 4.024 37.594-2.92 37.594-15.5s-16.835-26.038-37.594-30.063c-3.893-.755-7.657-1.137-11.188-1.156zm156.345 0c-3.53.02-7.295.4-11.188 1.156-20.76 4.025-37.593 17.483-37.593 30.063 0 12.58 16.833 19.524 37.592 15.5 20.76-4.025 37.594-17.484 37.594-30.063 0-10.22-11.105-16.74-26.406-16.656z"/></svg> Runenwacht</span><output></output></header>
  <canvas tabindex="0" width="1100" height="690" role="application" aria-label="Runenwacht. Mit Pfeiltasten oder WASD gehen, mit Zielhilfe die nächste Rune erreichen."></canvas>
  <footer><p role="status"></p><button>Brücke sperren</button><button>Pause</button><button id="hint"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M258.396 21.375l-17.503 64.1c-1.133 2.452-1.782 5.172-1.782 8.05 0 10.634 8.62 19.256 19.255 19.256 10.634 0 19.256-8.62 19.256-19.255 0-.72-.045-1.426-.122-2.125h.022l-.05-.18c-.23-1.917-.737-3.746-1.488-5.45l-17.586-64.395zm118.21 31.494l-46.21 45.77c-6.03 3.254-10.126 9.626-10.126 16.956 0 10.633 8.622 19.254 19.255 19.254.668 0 1.327-.034 1.977-.1 7.608 5.175 14.85 11.125 21.6 17.875 57.872 57.872 57.87 151.418 0 209.29-6.75 6.747-13.99 12.694-21.594 17.868-.65-.066-1.308-.1-1.975-.1-10.634 0-19.256 8.623-19.256 19.256 0 7.006 3.757 13.12 9.352 16.49l46.694 46.252-18.545-70.55c6.468-4.81 12.67-10.137 18.536-16.003l6.608-6.61-.334-.332c3.252-3.637 6.305-7.388 9.183-11.23l71.057 18.68-51.63-52.126c6.54-15.08 10.757-30.926 12.636-46.996l70.61-19.282-70.56-19.267c-1.82-15.925-5.937-31.633-12.343-46.59l51.234-51.727-70.318 18.483c-4.842-6.536-10.22-12.8-16.144-18.723-5.794-5.794-11.916-11.063-18.298-15.824l18.587-70.717zm-236.307.005l17.112 65.107c.218 1.76.662 3.45 1.322 5.032l.153.582c-6.38 4.76-12.498 10.023-18.29 15.814-5.92 5.92-11.294 12.18-16.136 18.715L54.024 139.61l51.31 51.802c-6.41 14.945-10.535 30.64-12.376 46.553l-70.562 19.27L92.95 276.5c1.856 16.108 6.06 31.994 12.595 47.105l-51.574 52.07 70.952-18.648c4.722 6.312 9.94 12.368 15.676 18.102 5.815 5.814 11.96 11.102 18.367 15.876-1.004 2.215-1.613 4.646-1.707 7.213l-16.678 63.456 48.91-48.447-.037-.08c3.86-3.52 6.297-8.575 6.297-14.21 0-10.634-8.622-19.256-19.256-19.256-.395 0-.786.015-1.176.04-7.573-5.16-14.783-11.088-21.506-17.81-57.872-57.872-57.872-151.417 0-209.29 6.725-6.723 13.938-12.65 21.514-17.81.39.022.782.036 1.178.036 10.634 0 19.254-8.62 19.254-19.254 0-6.22-2.963-11.736-7.54-15.256L140.3 52.875zm127.436 89.87v49.02l33.602 19.292 46.18-25.045-79.782-43.268zm-18.69.312l-79.722 42.957 46.31 24.955 33.413-19.062v-48.85zM159.9 202.164v114.012l46.346-24.975v-64.063L159.9 202.164zm196.985.027l-46.342 25.134v63.7l46.342 25.136V202.19zm-98.367 5.83l-33.584 19.158v64.285l33.584 19.162 33.336-19.145v-64.318l-33.336-19.14zm43.082 99.416l-33.864 19.445v47.056l78.24-42.432-44.376-24.068zm-86.24.084l-44.495 23.976 78.182 42.127v-46.885L215.36 307.52zm43.005 94.234c-10.634 0-19.254 8.622-19.254 19.256 0 2.74.582 5.342 1.615 7.703l17.67 64.713 17.787-65.12c.57-1.39.965-2.86 1.197-4.388l.06-.23h-.026c.122-.878.207-1.767.207-2.678 0-10.634-8.62-19.256-19.255-19.256z"/></svg> Zielhilfe</button><button id="reset">Neustart</button></footer>
  <small>Tippe auf die Runen oder gehe mit WASD und Pfeiltasten. Die Zielhilfe führt dich zum nächsten Objekt. Mit dem Brückenschalter kannst du die Wegsuche testen.</small><small>Eigene Browserquest · Symbole <a href="https://game-icons.net/1x1/lorc/hood.html">Hood</a> und <a href="https://game-icons.net/1x1/lorc/crystal-shine.html">Crystal Shine</a> von Lorc, farblich angepasst · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a></small></section>`;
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
  const msg=root.querySelector('p'),reset=root.querySelector('#reset'),score=root.querySelector('output');
  const runes=['3,7','4,4'],dirs={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  let player=start,bag=new Set(),won=false,steps=0,route=[],timer,from,when=0;
  const xy=k=>pos(...map.get(k));
  function status(note=''){
   score.textContent='✦ '+bag.size+'/2  ·  '+steps+(steps===1?' Schritt':' Schritte');
   msg.textContent=note||(won?'Quest geschafft! Kristall geborgen in '+steps+' Schritten.':bag.size===2?'Brücke offen! Hol den goldenen Kristall.':'Sammle beide violetten Runen auf der linken Insel.');
  }
  function stop(){clearTimeout(timer);route=[]}
  function restart(){stop();player=start;bag.clear();steps=0;won=false;blocked=true;from=null;solve();build();status();draw()}
  function valid(k){return map.has(k)&&!obstacles.has(k)&&!(blocked&&k==='6,5')}
  function step(k){
   if(won)return;
   if(k===goal&&bag.size<2){status('Der Kristall ist noch versiegelt. Sammle beide Runen.');return}
   if(!valid(k)){status('Hier geht es nicht weiter. Wähle ein freies Feld.');return}
   from=xy(player);when=performance.now();player=k;steps++;
   if(runes.includes(k)&&!bag.has(k)){
    bag.add(k);if(bag.size===2){blocked=false;solve();build()}
   }
   won=k===goal&&bag.size===2;status();draw();
  }
  function go(dest){
   if(won)return;
   stop();
   if(dest===goal&&bag.size<2){status('Der Kristall ist versiegelt. Sammle erst beide Runen.');return}
   const queue=[player],prev=new Map([[player,null]]);
   for(let h=0;h<queue.length;h++){
    const k=queue[h],[x,y]=map.get(k);
    if(k===dest)break;
    for(const [a,b] of Object.values(dirs)){const next=key(x+a,y+b);if(valid(next)&&!prev.has(next)){prev.set(next,k);queue.push(next)}}
   }
   if(!prev.has(dest)){status('Kein Weg dorthin. Tippe auf eine Rune oder ein freies Feld.');return}
   for(let k=dest;k!==player;k=prev.get(k))route.unshift(k);
   function walk(){if(route.length&&!won){step(route.shift());if(route.length)timer=setTimeout(walk,155)}}
   walk()
  }
  c.onclick=e=>{
   c.focus({preventScroll:true});const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*1100/r.width,y=(e.clientY-r.top)*690/r.height;
   for(const k of [...runes.filter(k=>!bag.has(k)),goal]){
    const [u,v]=xy(k);if(Math.hypot(u-x,v-30-y)<54){go(k);return}
   }
   const a=(x-515)/44,b=(y-138)/21;
   go(key(Math.round((a+b)/2),Math.round((b-a)/2)))
  };
  c.onkeydown=e=>{
   const d=dirs[e.key]||dirs[({w:'ArrowUp',a:'ArrowLeft',s:'ArrowDown',d:'ArrowRight'})[e.key.toLowerCase()]];
   if(!d)return;e.preventDefault();stop();const [x,y]=map.get(player);step(key(x+d[0],y+d[1]))
  };
  reset.onclick=()=>{restart();c.focus({preventScroll:true})};
  root.querySelector('#hint').onclick=()=>go(runes.find(k=>!bag.has(k))||goal);
  function paintHero(){
   for(const k of route)oval(...xy(k),5,3,'#e1ff52');
   for(const k of runes)if(!bag.has(k)){
    const [x,y]=xy(k),h=y-32+5*Math.sin(t*3);
    glow(x,h,68,'#ed56ff');oval(x,y,30,12,'#ba74ff99');
    poly([[x,h-32],[x+23,h],[x,h+26],[x-23,h]],'#ffddff');
    poly([[x,h-24],[x+16,h],[x,h+17],[x-16,h]],'#8822e5');
    oval(x,h,6,9,'white')
   }
   const p=run&&from?Math.min(1,(performance.now()-when)/145):1,[a,b]=xy(player);
   const x=p===1?a:from[0]+(a-from[0])*p,y=(p===1?b:from[1]+(b-from[1])*p)-Math.sin(p*Math.PI)*9;
   oval(x,y,24,9,'#06132399');glow(x,y-30,55,'#d7ff5f70');
   for(let d of [-1,1])block(x+d*9,y-12,9,4,10,'#dc9a56','#4a3041','#261e37');
   poly([[x,y-52],[x-25,y-9],[x+22,y-11]],'#fb475d','#611a48');
   oval(x,y-40,21,21,'#ffd663');oval(x,y-40,17,17,'#162038');
   for(let d of [-1,1])oval(x+d*6,y-39,3,5,'#adfff7');
   poly([[x+14,y-20],[x+36,y-58],[x+35,y-39],[x+19,y-17]],'#efffff');
   if(won){
    for(let i=0;i<80;i++)oval((i*179)%1100,(i*53+t*95)%690,4,7,['#fd6','#9ff','#f8c'][i%3]);
    g.fillStyle='#0a1126eb';g.fillRect(230,40,640,94);g.fillStyle='#e1ff52';g.textAlign='center';g.font='bold 46px monospace';g.fillText('✦ QUEST GESCHAFFT ✦',550,102)
   }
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
   paintHero();
  }
  function tick(now){
   if(now-last>39){t+=Math.min(.08,(now-last)/1000);last=now;draw()}
   raf=requestAnimationFrame(tick);
  }
  function sync(){
   cancelAnimationFrame(raf);pause.textContent=run?'Pause':'Abspielen';draw();
   if(visible&&run)raf=requestAnimationFrame(tick);
  }
  bridge.onclick=()=>{if(won)return;stop();if(player==='6,5'||player==='7,5'){status('Verlasse zuerst die Brücke.');return}blocked=!blocked;solve();build();draw()};
  pause.onclick=()=>{run=!run;sync()};
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()});
  const motion=e=>{run=e.type==='jr-motion'?e.detail:!pref.matches;sync()};
  this.attach=()=>{observer.observe(c);window.addEventListener('jr-motion',motion);pref.addEventListener('change',motion)};
  this.detach=()=>{observer.disconnect();cancelAnimationFrame(raf);window.removeEventListener('jr-motion',motion);pref.removeEventListener('change',motion)};
  restart();sync();
 }
 connectedCallback(){this.attach()}
 disconnectedCallback(){this.detach()}
});