(() => {
 const data = [
  ['Recherche','Was fragen Käufer vor dem ersten Duftkauf?', [0,1,2], 'Ein Vergleich hilft bei der Auswahl. Wie trägt man Öl auf? Wie unterscheidet sich die Anwendung von einem Spray? Zeige beide Handgriffe nebeneinander.'],
  ['Angebotsplanung','Wie lässt sich ein Suchaudit eingrenzen?', [3,4,0], 'Eine Kollektion auswählen, fünf Kaufanfragen festlegen und die angezeigten Quellen dokumentieren. Jede Empfehlung erhält einen Beleg und einen Prüfschritt.'],
  ['Kreativbriefing','Welche fünf Clips erklären einen Duft?', [5,2,1], 'Fünf Entwürfe für kurze Produktfilme – der erste Tropfen, Öl und Spray im Vergleich, die Reisegröße, der Flakon im Gegenlicht und das Auspacken einer Probe.']
 ];
 const docs=['Käuferfragen','Produktmerkmale','Themenplan','Leistungsumfang','Prüfkriterien','Bildkonzept'];
 const points=[[113,103],[312,65],[492,146],[447,328],[246,374],[92,265]];
 class Knowledge extends HTMLElement {
  constructor(){
   super();
   const r=this.attachShadow({mode:'open'});
   r.innerHTML=`<style>
   :host{display:block;min-width:0;container-type:inline-size;color:#f4f3ff;font:15px/1.5 Inter,Arial,sans-serif}
   *{box-sizing:border-box}
   section{border:1px solid #9893ff42;border-radius:20px;overflow:hidden;background:linear-gradient(115deg,#100f20,#0b0b13)}
   header,nav{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
   header{justify-content:space-between;margin:22px 4% 18px;font:11px/1.5 monospace;text-transform:uppercase;letter-spacing:.11em;color:#cbc7f2}
   header span{color:#dbff58}
   nav{padding:0 4% 20px;border-bottom:1px solid #ffffff1a}
   button{font:600 14px/1.3 inherit;font-family:inherit;color:inherit;background:#ffffff06;padding:12px 17px;border-radius:999px;border:1px solid #ffffff30;min-height:44px;cursor:pointer}
   button:hover{border-color:#dfff66}button:focus-visible{outline:2px solid white;outline-offset:3px}
   button[aria-pressed=true]{background:#e1ff52;color:#10100f;border-color:#e1ff52}
   main{display:grid;grid-template-columns:55% 45%;align-items:center}
   canvas{display:block;width:100%;aspect-ratio:600/440}
   article{padding:7% 9% 8% 5%;min-width:0}
   h3{margin:0 0 22px;font-size:clamp(22px,2.4cqw,35px);line-height:1.12;letter-spacing:-.04em;text-wrap:balance}
   ol{list-style:none;padding:0;margin:0 0 24px}
   li{display:flex;align-items:center;gap:10px;font-size:14px;padding:8px 0}
   b,small{font:12px monospace;color:#e1ff52}
   small{letter-spacing:.12em;text-transform:uppercase}
   i{background:#282638;flex:1;height:4px;border-radius:6px;min-width:22px}
   em{display:block;background:linear-gradient(90deg,#8a6afa,#d6c6ff);height:100%;border-radius:6px;transform-origin:left}
   li:first-child em{background:#e1ff52}
   p{font-size:15px;color:#dedcef;margin:6px 0 0;line-height:1.6}
   @container(max-width:770px){main{grid-template-columns:100%}canvas{max-width:530px;margin:auto}article{padding:0 6% 7%}button{padding:10px 12px;font-size:13px}}
   </style><section><header><span>✦ Knowledge Factory</span>Demo · illustrative Gewichtung</header><nav aria-label="Beispielanfragen">${data.map(row=>'<button type="button">'+row[0]+'</button>').join('')}</nav><main><canvas aria-hidden="true"></canvas><article aria-live="polite"></article></main></section>`;
   const c=r.querySelector('canvas'),g=c.getContext('2d'),out=r.querySelector('article'),buttons=[...r.querySelectorAll('button')];
   let seed=217;
   const rand=()=>((seed=seed*16807%2147483647)/2147483647);
   const clouds=points.map(([x,y])=>Array.from({length:92},()=>{const a=rand()*6.28,d=rand()**1.4*69;return [x+Math.cos(a)*d,y+Math.sin(a)*d*.83,rand()*1.7]}));
   const galaxy=Array.from({length:1100},()=>[rand()*600,rand()*440,rand()**4*1.35+.24]);
   const pref=matchMedia('(prefers-reduced-motion: reduce)');
   let active=0,visible=false,run=!pref.matches,frame=0,last=0,start=0;
   function dot(x,y,size,color){
    g.fillStyle=color;g.beginPath();g.arc(x,y,size,0,Math.PI*2);g.fill();
   }
   function glow(x,y,size,color){
    const fill=g.createRadialGradient(x,y,0,x,y,size);
    fill.addColorStop(0,color);fill.addColorStop(1,'#29105900');dot(x,y,size,fill);
   }
   function draw(now){
    const t=run?now/1000:0,sel=data[active][2],progress=run?Math.min(1,(now-start)/650):1;
    g.clearRect(0,0,600,440);
    glow(300,220,222,'#6246ce69');
    for(const [x,y,d] of galaxy)dot(x,y,d,'#aba8fd70');
    g.lineWidth=.85;g.strokeStyle='#b9acff38';
    for(let i=0;i<6;i++){
     g.beginPath();g.ellipse(300,220,166+i*12,68+i*11,i*.52+t*.035,0,Math.PI*2);g.stroke();
    }
    clouds.forEach((cloud,i)=>{
     const [x,y]=points[i],rank=sel.indexOf(i),hit=rank>=0;
     const col=hit?(rank===0?'#e1ff52':'#c2aaff'):'#8876cb';
     glow(x,y,88,col+'45');
     for(let j=0;j<cloud.length;j++){
      const [a,b,size]=cloud[j];
      if(j%4===0){
       g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.strokeStyle=col+'40';g.stroke();
      }
      dot(a,b,size,col+(hit?'ca':'72'));
     }
     if(hit){
      const cx=300+(x-300)*.52+(y-220)*.25,cy=220+(y-220)*.52-(x-300)*.25;
      g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(cx,cy,300,220);g.strokeStyle=col;g.lineWidth=rank===0?2:1;g.stroke();g.lineWidth=.85;
      for(let j=0;j<16;j++){
       const u=(t*.42+rank*.33+1-j*.009)%1,v=1-u;
       dot(v*v*x+2*v*u*cx+u*u*300,v*v*y+2*v*u*cy+u*u*220,(16-j)*.22,col);
      }
     }
     glow(x,y,hit?31:14,col);
     dot(x,y,hit?11+progress*4:4,hit?col:'#9585da');
     if(hit){g.fillStyle='#0c0914';g.font='bold 17px monospace';g.textAlign='center';g.fillText('0'+(rank+1),x,y+6)}
    });
    glow(300,220,65,'#9871ff');
    for(let i=0;i<320;i++){
     const a=i*2.4+t*.6,b=Math.sqrt(i/320)*39;
     dot(300+Math.cos(a)*b,220+Math.sin(a)*b,1.3,'#e3dbff');
    }
    dot(300,220,19,'#130f29');
    g.fillStyle='#e1ff52';g.font='24px sans-serif';g.fillText('✦',300,228);
   }
   const loop=now=>{
    if(now-last>32){last=now;draw(now)}
    frame=requestAnimationFrame(loop);
   };
   const sync=()=>{
    cancelAnimationFrame(frame);
    draw(performance.now());
    if(visible&&run&&!document.hidden)frame=requestAnimationFrame(loop);
   };
   function select(i){
    active=i;start=performance.now();
    const [,q,ids,answer]=data[i];
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    out.innerHTML='<h3>'+q+'</h3><ol>'+ids.map((n,j)=>'<li><b>0'+(j+1)+'</b>'+docs[n]+'<i><em style="width:'+([97,73,49][j]-i*4)+'%"></em></i></li>').join('')+'</ol><small>Beispielantwort</small><p>'+answer+'</p>';
    if(run&&visible)out.querySelectorAll('em').forEach((el,j)=>el.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:420,delay:j*70,fill:'backwards',easing:'ease-out'}));
    sync();
   }
   buttons.forEach((b,i)=>b.onclick=()=>select(i));
   const resize=new ResizeObserver(()=>{
    const w=Math.min(1600,Math.max(600,Math.round(c.clientWidth*devicePixelRatio)));
    c.width=w;c.height=Math.round(w*440/600);g.setTransform(w/600,0,0,w/600,0,0);sync();
   });
   const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
   const motion=e=>{run=e.type==='jr-motion'?Boolean(e.detail):!pref.matches;sync()};
   this.attach=()=>{resize.observe(c);view.observe(c);window.addEventListener('jr-motion',motion);pref.addEventListener('change',motion);document.addEventListener('visibilitychange',sync)};
   this.detach=()=>{resize.disconnect();view.disconnect();cancelAnimationFrame(frame);window.removeEventListener('jr-motion',motion);pref.removeEventListener('change',motion);document.removeEventListener('visibilitychange',sync)};
   select(0);
  }
  connectedCallback(){this.attach()}
  disconnectedCallback(){this.detach()}
 }
 if(!customElements.get('knowledge-map'))customElements.define('knowledge-map',Knowledge);
})();
