(()=>{
const hues={pim:155,seo:82,export:186,mcp:250,agenturportal:210,akquise:28,matching:325,hermes:165,'hermes-studio':269,agentur:205,minjae:338,licht:42,video:196,veo:12,idle:284,labor:146,jasonos:72,joker:305,nk:190};
const motion=matchMedia('(prefers-reduced-motion: reduce)'),active=new Set();
let run=!motion.matches,raf=0,clock=0,last=0;
function tick(now){
 raf=0;
 if(!run||!active.size||document.hidden)return;
 if(now-last>=(innerWidth<700?76:48)){
  clock+=Math.min(.1,(now-last)/1000);last=now;
  for(const node of active)node.paint(clock);
 }
 raf=requestAnimationFrame(tick);
}
function resume(){if(!raf&&run&&active.size)raf=requestAnimationFrame(tick)}
window.addEventListener('jr-motion',e=>{run=e.detail;resume()});
motion.addEventListener('change',()=>{run=!motion.matches;resume()});
document.addEventListener('visibilitychange',resume);
const view=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.isIntersecting){active.add(e.target);e.target.resize()}
  else active.delete(e.target);
 }
 resume();
});
const sizes=new ResizeObserver(entries=>{for(const e of entries)if(active.has(e.target))e.target.resize()});
customElements.define('project-art',class extends HTMLElement{
 static get observedAttributes(){return ['kind']}
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML='<style>:host{display:block;contain:paint;background:#080913}canvas{display:block;width:100%;height:100%;position:absolute;inset:0}</style><canvas aria-hidden="true"></canvas>';
  this.c=root.querySelector('canvas');this.g=this.c.getContext('2d',{alpha:false});
 }
 connectedCallback(){view.observe(this);sizes.observe(this)}
 disconnectedCallback(){view.unobserve(this);sizes.unobserve(this);active.delete(this)}
 attributeChangedCallback(){if(active.has(this))this.paint(clock)}
 resize(){
  const w=this.clientWidth,h=this.clientHeight;
  if(!w||!h)return;
  const r=Math.min(devicePixelRatio,2,Math.sqrt((innerWidth<700?230000:650000)/(w*h)));
  this.c.width=w*r;this.c.height=h*r;this.paint(clock);
 }
 paint(t){
  const g=this.g,{width:w,height:h}=this.c,id=this.getAttribute('kind'),hue=hues[id]||170;
  if(!w||!h)return;
  const {sin,cos,PI}=Math,tau=PI*2;
  const ink=(l,a=1,d=0)=>'hsla('+(hue+d)+',91%,'+l+'%,'+a+')';
  const s=Math.min(w/440,h/320),a=-.44+.21*sin(t*.71+hue),tilt=.30+.07*cos(.81*t);
  g.setTransform(s,0,0,s,w/2,h/2);
  function radial(x,y,r,center,end){
   const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,center);grad.addColorStop(1,end);return grad;
  }
  g.fillStyle=radial(0,-16,265,ink(20), '#060812');g.fillRect(-w/s,-h/s,2*w/s,2*h/s);
  function dot(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
  function glow(x,y,r,l=60){dot(x,y,r,radial(x,y,r,ink(l,.55),ink(50,0)))}
  function line(points,color,width=1,fill){
   g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
   if(fill){g.closePath();g.fillStyle=fill;g.fill()}
   if(color){g.strokeStyle=color;g.lineWidth=width;g.stroke()}
  }
  const p=(x,y,z)=>[x*cos(a)+z*sin(a),y*cos(tilt)+(z*cos(a)-x*sin(a))*sin(tilt)];
  for(let i=0;i<80;i++)dot(sin(i*245.96)*355,cos(i*48.7)*192,.3+i%3*.26,ink(86,.34+.21*sin(t+i)));
  glow(-81,-44,112,38);
  for(let i=0;i<3;i++){
   g.beginPath();g.ellipse(0,106,108+i*21,19+4*i,0,0,tau);
   g.lineWidth=.85;g.strokeStyle=ink(65,.56-i*.18);g.stroke();
  }
  const q=t*.8;glow(129*cos(q),106+23*sin(q),12);dot(129*cos(q),106+23*sin(q),1.6,'white');
  g.translate(0,-5+4*sin(t*1.3));
  function face(points,l,d=0){
   const pts=points.map(v=>p(...v));
   const gr=g.createLinearGradient(...pts[0],...pts[Math.floor(pts.length/2)]);
   gr.addColorStop(0,ink(Math.min(96,l+27),1,d));gr.addColorStop(.24,ink(l,1,d));gr.addColorStop(.72,ink(l*.53,1,d+14));gr.addColorStop(1,ink(l+9,1,d));
   line(pts,ink(86,.69,d),.8,gr);
  }
  function box(x,y,z,w,h,b,l=17,d=0){
   const X=x+w/2,L=x-w/2,T=y-h/2,B=y+h/2,F=z+b/2,R=z-b/2;
   face([[X,T,R],[X,T,F],[X,B,F],[X,B,R]],l*.7,d);
   face([[L,T,R],[X,T,R],[X,T,F],[L,T,F]],l+15,d);
   face([[L,T,F],[X,T,F],[X,B,F],[L,B,F]],l,d);
  }
  function wire(list,width=2,col=ink(82)){line(list.map(v=>p(...v)),col,width)}
  function node(x,y,z,r){
   const [u,v]=p(x,y,z);glow(u,v,r*2.6);
   dot(u,v,r,radial(u-r*.35,v-r*.42,r*1.4,'#ffffff',ink(21)));
   dot(u-r*.26,v-r*.35,r*.18,'white');
  }
  function ring(x,y,z,r,width=4,col=ink(80)){
   wire(Array.from({length:49},(_,i)=>[x+r*cos(i*tau/48),y+r*sin(i*tau/48),z]),width,col);
  }
  function play(x,y,z,r){face([[x-r*.6,y-r,z],[x+r,y,z],[x-r*.6,y+r,z]],66)}
  function page(x,y,z,w,h){
   box(x,y,z,w,h,7);for(let i=0;i<4;i++)box(x-w*.07,y-h*.28+i*h*.15,z+5,w*(i%2?.48:.66),4,1,55);
  }
  switch(id){
   case 'pim':
    for(let i=0;i<4;i++)box(0,65-i*34,0,142,18,102,18+i*5);
    for(let i=0;i<19;i++)box(-52+i*5.7,-18,54,1+i%3,23-i%2*4,2,63);
    break;
   case 'seo':
    for(let i=0;i<5;i++){const height=47+i*24+9*sin(i+t*2);box(-81+i*41,67-height/2,0,27,height,35,22+i*6)}
    ring(-8,-28,49,47,10,ink(30));ring(-8,-28,51,47,3);wire([[25,5,50],[78,58,50]],12);break;
   case 'export':
    for(let i=0;i<3;i++)page(-21+i*12,-6+i*7,i*22,132,147);
    face([[5,0,57],[34,0,57],[34,38,57],[59,38,57],[19,82,57],[-20,38,57],[5,38,57]],58);break;
   case 'mcp':
    for(let i=0;i<6;i++){
     const v=i*PI/3+t*.21,x=101*cos(v),y=94*sin(v),z=33*sin(v*2);
     wire([[0,0,0],[x*.69,0,z],[x*.69,y,z],[x,y,z]],2);
     box(x,y,z,24,24,24,41);node(x,y,z+14,4);
    }
    box(0,0,0,68,68,68,35);node(0,0,35,15);break;
   case 'agenturportal':
    for(let i=2;i>=0;i--){
     const x=24*i,y=-i*7,z=-43*i;
     box(x-88,y,z,12,164,18,36);box(x+88,y,z,12,164,18,36);box(x,y-80,z,187,13,18,47);box(x,y+80,z,187,10,18);
    }
    page(0,5,19,82,103);break;
   case 'akquise':
    page(0,-27,-10,152,125);
    box(0,29,0,194,105,14,24);
    face([[-97,-24,8],[0,42,8],[97,-24,8]],42);
    wire([[-97,82,9],[-18,31,9],[0,42,9],[18,31,9],[97,82,9]],2);node(0,40,13,11);break;
   case 'matching':
    for(const k of [-1,1]){
     box(k*72,0,-10,90,134,14);
     node(k*72,-27,0,17);box(k*72,7,0,47,10,4,43);box(k*72,33,0,58,4,4,52);
    }
    ring(0,0,32,35,6);wire([[-20,0,35],[-5,15,35],[22,-14,35]],7);break;
   case 'hermes':
    box(0,0,0,234,147,18);
    for(let i=0;i<3;i++){
     const x=-73+i*73;
     box(x,-54,11,56,4,4,66);
     for(let j=0;j<3-i;j++)box(x,-25+j*35,15,59,25,10,26+i*10,i*20);
    }break;
   case 'hermes-studio':
    box(0,0,0,226,137,19);
    for(let i=0;i<7;i++){
     const x=i*29-87;box(x,0,11,3,101,2,44);box(x,sin(t+i*4)*34,18,19,14,11,56);
    }break;
   case 'agentur':
    for(let i=0;i<3;i++){const x=i*61-61,H=[110,180,132][i];box(x,78-H/2,0,46,H,62,18);for(let j=0;j<H/19-1;j++)box(x,60-18*j,32,32,5,2,48+j%3*8)}
    break;
   case 'minjae':
    box(0,25,0,96,118,75,46);
    box(0,-43,0,56,18,50,53);box(0,-72,0,36,39,33,21);
    box(0,23,39,62,54,3,67);
    for(let i=0;i<3;i++)box(0,15+i*9,42,41-i*6,2,2,22);
    node(86,-23,10,11);node(99,-51,10,6);break;
   case 'licht':
    box(0,55,0,53,61,45,33);
    for(let i=0;i<5;i++)box(0,37+i*10,0,61,5,52,48);
    glow(0,-30,112,68);ring(0,-32,0,62,4);
    wire([[-28,26,0],[-13,-31,0],[0,-9,0],[13,-31,0],[28,26,0]],4,'white');node(0,-9,0,7);break;
   case 'video':
    box(0,3,0,223,131,18);play(0,0,13,33);
    for(let i=0;i<9;i++)for(let y of [-49,55])box(i*24-96,y,12,13,9,3,53);break;
   case 'veo':
    box(-18,24,0,148,88,49,28);
    for(let x of [-59,24]){ring(x,-55,5,36,7);node(x,-55,6,9);for(let i=0;i<5;i++){const v=t+i*tau/5;node(x+22*cos(v),-55+22*sin(v),5,4)}}
    face([[57,6,9],[110,-19,9],[110,68,9],[57,46,9]],47);break;
   case 'idle':
    face([[-76,-68,0],[0,-92,0],[76,-68,0],[66,20,0],[0,89,0],[-66,20,0]],28);
    face([[-58,-55,3],[0,-75,3],[58,-55,3],[50,15,3],[0,67,3],[-50,15,3]],15);
    face([[0,-110,16],[-16,-72,16],[0,31,16],[16,-72,16]],58);
    wire([[0,-110,17],[0,30,17]],2);box(0,59,17,13,53,14,37);box(0,30,17,93,13,15,50);node(0,33,29,10);break;
   case 'labor':
    for(let j=0;j<4;j++){
     const z=-60+j*38;
     const pts=Array.from({length:24},(_,i)=>[i*9-101,-22*sin(t+i*.6+j)-i*3+29+17*sin(i*3),z]);
     wire([...pts,[106,78,z],[-101,78,z]],1,ink(60,.5));wire(pts,3,ink(65+j*7));node(...pts[17],5);
    }break;
   case 'jasonos':
    box(0,79,0,108,8,66);box(0,53,0,29,53,23);
    box(0,-19,0,221,140,21);box(0,-20,12,202,119,4,9);
    wire([[-72,-50,17],[-43,-25,17],[-72,0,17]],7);if(sin(t*4)>-.55)box(-11,1,17,42,6,2,65);break;
   case 'joker':
    for(let i=0;i<4;i++){
     box(0,68-i*42,0,146,34,81,18);
     for(let j=0;j<8;j++)box(-56+j*10,68-i*42,42,4,16,2,37);
     node(51,68-i*42,43,6);
    }break;
   case 'nk':
    box(0,0,0,118,177,70,21);box(-14,-14,36,77,124,3,10);
    for(let j=0;j<3;j++){for(let i=0;i<4;i++)box(-41+i*18,-56+j*39,42,11,23,9,45,i*33);box(-14,-42+j*39,42,79,4,10,60)}
    box(41,-29,41,20,30,8,46);box(0,67,39,67,14,5,7);break;
  }
 }
});
})();

