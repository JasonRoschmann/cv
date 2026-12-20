customElements.define('motion-lab',class extends HTMLElement{
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>
  :host{display:block;min-width:0;container-type:inline-size;color:white;font:14px/1.4 Inter,Arial,sans-serif}
  *{box-sizing:border-box}section{border-radius:20px;overflow:hidden;border:1px solid #ffffff25;background:#14161a}
  figure{margin:0;position:relative;isolation:isolate;overflow:hidden;height:clamp(340px,49cqw,690px);background:#08090f}
  canvas,figure:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
  canvas{touch-action:pan-y;cursor:crosshair}
  figure:after{content:'';pointer-events:none;z-index:-1;background:linear-gradient(#05070e77,transparent 30%,transparent 60%,#05070eaa)}
  figcaption,header,footer,nav,label{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
  header,figcaption{pointer-events:none;position:absolute;inset-inline:4%;justify-content:space-between;font:12px monospace;letter-spacing:.08em;text-shadow:0 2px 6px #000}
  header{top:7%}figcaption{bottom:6%;align-items:end}strong{font:600 clamp(54px,9cqw,138px)/.95 Inter,Arial;letter-spacing:-.08em}
  b{color:#e1ff52}footer{padding:16px 3%;justify-content:space-between}
  button{font:inherit;color:white;border:1px solid #ffffff32;background:#20232b;border-radius:32px;min-height:44px;padding:8px 14px;cursor:pointer;display:flex;align-items:center;gap:8px}
  button[aria-pressed=true],button:hover{border-color:#e1ff52}button:last-child:not(nav button){background:#e1ff52;color:#121419;font-weight:600;min-width:98px;justify-content:center}
  i{width:17px;height:17px;background:var(--swatch);border-radius:50%}
  input{width:clamp(75px,11cqw,180px);accent-color:#e1ff52;cursor:pointer;min-height:36px;margin:0}
  output{font:14px monospace;width:4ch}button:focus-visible,input:focus-visible{outline:2px solid white;outline-offset:3px}
  @container(max-width:720px){nav{width:100%;gap:5px}nav button{flex:1;justify-content:center;padding:6px;gap:5px;font-size:12px}label,footer{gap:7px}footer{font-size:12px}header,figcaption{font-size:11px}}
  </style>
  <section aria-label="Interaktive Lichtsimulation"><figure>
  <canvas aria-label="Bewegliche Lichtbänder. Position mit Pfeiltasten oder Zeiger ändern." tabindex="0"></canvas>
  <header><span><b>✳</b> MOTION LAB</span><span>01 / FLUID</span></header>
  <figcaption><strong>Fluid</strong><span>↔ Ziehen oder Pfeiltasten</span></figcaption></figure>
  <footer><nav aria-label="Farbwelt"><button style="--swatch:linear-gradient(135deg,#dfff48,#00e4ed,#9040ff)"><i></i>Aurora</button><button style="--swatch:linear-gradient(135deg,#ffc14e,#fc306e,#6f1db7)"><i></i>Solar</button><button style="--swatch:linear-gradient(135deg,#fff,#84cfff,#1527db)"><i></i>Polar</button></nav>
  <label>Tempo<input type="range" min="0.2" max="2" step="0.1" value="1"><output>1,0×</output></label>
  <button type="button"></button></footer></section>`;
  const q=s=>root.querySelector(s),c=q('canvas'),toggle=q('footer > button'),speed=q('input'),pref=matchMedia('(prefers-reduced-motion: reduce)');
  const colors=[['dfff32','14f9de','8240ff'],['ffc34f','ff3256','a91aff'],['ecffff','64c4ff','3049ee']];
  let palette=0,x=.48,y=.54,t=1.6,run=!pref.matches,visible=false,raf,last=0;
  let gl=c.getContext('webgl',{antialias:false,alpha:false,depth:false,stencil:false});
  let paint;
  if(gl){
   const program=gl.createProgram();
   function shader(type,src){
    const sh=gl.createShader(type);
    gl.shaderSource(sh,src);gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(program,sh);
   }
   shader(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
   shader(gl.FRAGMENT_SHADER,`precision highp float;
    uniform vec2 size,point;
    uniform float t;
    uniform vec3 a0,a1,a2;
    void main(){
      vec2 uv=gl_FragCoord.xy/size;
      vec2 p=(uv-.5)*vec2(size.x/size.y,1.);
      vec2 d=(uv-point)*vec2(size.x/size.y,1.);
      float m=exp(-3.5*dot(d,d));
      p+=.40*m*vec2(d.y,-d.x)+.33*m*(point-.5);
      float u=p.x+.09*sin(5.*p.y+t);
      float v=p.y+.15*sin(u*3.1+t*.62)+.095*cos(5.2*u-t*.53+3.*p.y);
      vec3 col=vec3(.002,.003,.008)+.028*a2*m;
      for(int j=0;j<5;j++){
        float i=float(j);
        float h=sin(3.*u+t*.6+i*.63);
        float f=v+.145*h+.045*cos(6.*u-t+i*.82)+.045*(i-2.);
        float w=.055+.175*(.5+.5*cos(u*3.+t*.42+i*.64));
        float r=f/w;
        float gate=smoothstep(-1.0,-.96,r)*(1.-smoothstep(.96,1.,r));
        float phase=.5+.5*sin(u*2.7+t*.43+i*1.12+r*.6);
        vec3 hue=mix(mix(a2,a1,smoothstep(.02,.6,phase)),a0,smoothstep(.62,1.,phase));
        float light=.08+.6*pow(.5+.5*sin(r*4.+u*2.+t*.8+i),4.);
        float edge=exp(-abs(r+.96)*28.)+.7*exp(-abs(r-.95)*42.);
        float shine=pow(.5+.5*cos(r*6.+u*4.+t*.65+i),28.);
        vec3 silk=hue*(light+edge*1.65)+vec3(.86,.95,1.)*(.46*shine+.5*edge);
        col=mix(col,silk,.76*gate)+hue*(.06*exp(-abs(f)*7.)+.32*exp(-abs(abs(r)-1.)*10.));
      }
      col+=.008*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.545);
      gl_FragColor=vec4(pow(1.-exp(-col*1.32),vec3(.8)),1.);
    }`);
   gl.linkProgram(program);gl.useProgram(program);
   const id=gl.getAttribLocation(program,'a');
   gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
   gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
   gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,2,gl.FLOAT,false,0,0);
   const loc=name=>gl.getUniformLocation(program,name),size=loc('size'),point=loc('point'),time=loc('t'),hues=[0,1,2].map(n=>loc('a'+n));
   paint=()=>{
    gl.viewport(0,0,c.width,c.height);gl.uniform2f(size,c.width,c.height);gl.uniform2f(point,x,y);gl.uniform1f(time,t);
    colors[palette].forEach((hex,i)=>gl.uniform3fv(hues[i],hex.match(/../g).map(a=>parseInt(a,16)/255)));
    gl.drawArrays(gl.TRIANGLES,0,3);
   };
  }else{
   const ctx=c.getContext('2d');
   paint=()=>{
    const w=c.width,h=c.height;
    ctx.globalCompositeOperation='source-over';ctx.fillStyle='#070812';ctx.fillRect(0,0,w,h);
    ctx.globalCompositeOperation='lighter';
    const gradient=ctx.createLinearGradient(0,0,w,h);
    colors[palette].forEach((hex,i)=>gradient.addColorStop(i*.5,'#'+hex));
    ctx.strokeStyle=gradient;
    for(let i=0;i<110;i++){
      ctx.beginPath();
      for(let j=0;j<=100;j++){
       const u=j/100,k=i/110;
       ctx.lineTo(u*w,h*(.5+.2*Math.sin(u*6+t+k*2)+.18*Math.cos(8*u-t*.6+k*4)+.8*(.5-y)*Math.exp(-14*(u-x)**2)));
      }
      ctx.globalAlpha=i%22===0?.8:.1;ctx.lineWidth=i%22===0?2:1.6;ctx.stroke();
    }
    ctx.globalAlpha=1;
   };
  }
  function tick(now){
   if(now-last>=30){t+=Math.min(.07,(now-last)/1000)*speed.value;last=now;paint()}
   raf=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(raf);
    toggle.textContent=run?'Ⅱ Pause':'▶ Start';
    if(run&&visible&&!document.hidden)raf=requestAnimationFrame(tick);
    else paint();
  }
  this.resize=new ResizeObserver(()=>{
   const w=c.clientWidth,h=c.clientHeight,scale=Math.min(1.5,devicePixelRatio,Math.sqrt(650000/Math.max(1,w*h)));
   c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));paint();
  });
  this.view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
  toggle.onclick=()=>{run=!run;sync()};
  const buttons=[...root.querySelectorAll('nav button')];
  buttons.forEach((b,i)=>b.onclick=()=>{palette=i;buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i));paint()});
  buttons[0].onclick();
  speed.oninput=()=>q('output').textContent=Number(speed.value).toFixed(1).replace('.',',')+'×';
  const clamp=n=>Math.min(1,Math.max(0,n));
  c.onpointerdown=c.onpointermove=e=>{
   const rect=c.getBoundingClientRect();x=clamp((e.clientX-rect.left)/rect.width);y=clamp(1-(e.clientY-rect.top)/rect.height);
   if(!run)paint();
  };
  c.onkeydown=e=>{
   if(!['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].includes(e.key))return;
   e.preventDefault();x=clamp(x+.07*((e.key==='ArrowRight')-(e.key==='ArrowLeft')));y=clamp(y+.07*((e.key==='ArrowUp')-(e.key==='ArrowDown')));paint();
  };
  this.motion=e=>{run=e.type==='jr-motion'?e.detail:!pref.matches;sync()};
  this.attach=()=>{this.resize.observe(c);this.view.observe(c);window.addEventListener('jr-motion',this.motion);pref.addEventListener('change',this.motion);document.addEventListener('visibilitychange',sync);sync()};
  this.detach=()=>{this.resize.disconnect();this.view.disconnect();cancelAnimationFrame(raf);window.removeEventListener('jr-motion',this.motion);pref.removeEventListener('change',this.motion);document.removeEventListener('visibilitychange',sync)};
 }
 connectedCallback(){this.attach()}
 disconnectedCallback(){this.detach()}
});
