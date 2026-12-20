customElements.define('flow-editor', class extends HTMLElement {
  constructor() {
    super();
    const root=this.attachShadow({mode:'open'});
    const tones=['#dcff47','#45f6f1','#b499ff'];
    const cuts=[[0,1,2],[2,0,1],[1,2,0]];
    const titles=['Zuschnitt','Untertitel','Freigabe'];
    const $=selector=>root.querySelector(selector);
    root.innerHTML=`<style>
    :host{display:block;min-width:0;container-type:inline-size;--lime:#e1ff52;color:#fff;font:12px/1.35 Inter,Arial,sans-serif}
    *{box-sizing:border-box}
    section{border:1px solid #ffffff25;border-radius:20px;overflow:hidden;background:linear-gradient(145deg,#27292d,#101113);box-shadow:0 20px 60px #0003;padding:clamp(10px,3cqw,26px)}
    header,footer,nav{display:flex;align-items:center;justify-content:space-between;gap:6px}
    header{margin-bottom:14px;font-weight:600;letter-spacing:-.03em;font-size:15px}
    small,time,aside{font:11px/1.2 Consolas,monospace;text-transform:uppercase;letter-spacing:.04em}
    small{color:#c6c6c6}
    header b,time{color:var(--lime)}
    figure{position:relative;aspect-ratio:1.75;overflow:hidden;border-radius:10px;background:#111;margin:0;isolation:isolate}
    canvas{display:block;width:100%;height:100%}.film{display:grid;place-items:center;font-size:clamp(10px,2.4cqw,20px);font-weight:600;color:white}
    figure:after{content:'';position:absolute;inset:0;background:linear-gradient(#0006,transparent 35%,#000b);z-index:-1}
    aside{position:absolute;top:8%;left:5%;background:#0009;padding:5px 8px;border-radius:4px}
    figcaption{position:absolute;bottom:8%;text-align:center;left:0;right:0;font:600 3.9cqw Inter,Arial}mark{padding:.1em .2em;border-radius:.2em;color:#080910}
    nav{margin:12px 0}
    button{min-height:40px;flex:1;background:#ffffff09;color:#eee;border:1px solid #ffffff20;border-radius:8px;font:600 12px Inter,Arial;cursor:pointer}
    button[aria-pressed=true],footer button{color:#101113;background:var(--lime);border-color:transparent}
    button:focus-visible,input:focus-visible{outline:2px solid white;outline-offset:3px}
    footer{margin-top:12px}
    footer button{flex:none;width:42px;border-radius:50%;height:42px;font-size:17px}
    .track{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:3px;padding-top:12px;background:repeating-linear-gradient(90deg,#ffffff55 0 1px,transparent 1px 5%) top/100% 6px no-repeat}
    .film{height:clamp(35px,10cqw,70px);border:1px solid #ffffff38;background-size:33.333% 100%;border-radius:5px;opacity:.65}
    .film.on{border-color:var(--lime);opacity:1}
    svg{width:100%;height:32px;grid-column:1/-1;background:#e1ff5217;border-radius:4px}
    i,input{position:absolute;top:0;bottom:0;margin:0;height:100%}
    i{background:white;width:2px;box-shadow:0 0 6px #000;pointer-events:none}
    i:before{content:'';position:absolute;left:-4px;top:0;border-top:8px solid white;border-inline:5px solid transparent}
    input{left:-8px;width:calc(100% + 16px);appearance:none;background:transparent;cursor:ew-resize}
    input::-webkit-slider-thumb{appearance:none;width:16px;height:40px;background:transparent}
    input::-moz-range-thumb{width:16px;border:none;background:transparent}
    input::-moz-range-track{background:transparent}
    @media(hover:hover){button:hover{border-color:var(--lime);filter:brightness(1.15)}}
    @container(max-width:350px){small,time,aside{font-size:10px}nav button{font-size:11px;padding:0}header{font-size:14px}}
    </style>
    <section aria-label="Interaktive Schnittdemo">
      <header><span><b>▰▰</b> FlowKI Studio</span><small>Schnittdemo</small></header>
      <figure><canvas width="1120" height="640" aria-hidden="true"></canvas><aside></aside><figcaption></figcaption></figure>
      <nav aria-label="Schnittvariante">${['A','B','C'].map(letter=>'<button>Cut '+letter+'</button>').join('')}</nav>
      <div class="track">
        <div class="film"></div><div class="film"></div><div class="film"></div>
        <svg viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true">
        <path stroke="#e1ff52" stroke-width="2.3" d="${Array.from({length:150},(_,i)=>{
          const a=2+20*Math.abs(Math.sin(i*.12)*Math.cos(i*.47)*Math.sin(i*3.76));
          return 'M'+(i*4+2)+' '+(24-a)+'v'+2*a;
        }).join('')}"/></svg>
        <i></i><input aria-label="Abspielposition in Sekunden" type="range" min="0" max="9" step=".1" value="0">
      </div>
      <footer><button></button><time></time><small>00:09.0</small></footer>
    </section>`;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const tabs=[...root.querySelectorAll('nav button')];
    const clips=[...root.querySelectorAll('.film')];
    const play=$('footer button'),slider=$('input');
    let t=0,variant=0,playing=!reduced.matches,visible=false,last=0,raf,scene=-1;
    const ctx=$('canvas').getContext('2d');
    const words=['Den Ausschnitt wählen','Jedes Wort betonen','Den Clip freigeben'];
    let word=-1;
    function draw(){
      const part=Math.min(2,Math.floor(t/3)),idx=cuts[variant][part];
      const local=t-3*part, accent=tones[idx], current=Math.min(2,Math.floor(local));
      if(part!==scene){
        scene=part;word=-1;
        clips.forEach((clip,j)=>clip.classList.toggle('on',j===part));
        $('aside').textContent='CUT '+['A','B','C'][variant]+'  /  0'+(part+1);
      }
      if(word!==current){
        word=current;
        $('figcaption').innerHTML=words[idx].split(' ').map((w,j)=>j===word?'<mark style="background:'+accent+'">'+w+'</mark>':w).join(' ');
      }
      const u=reduced.matches?1:local;
      const bg=ctx.createRadialGradient(840,270,5,670,350,740);
      bg.addColorStop(0,accent+'65');bg.addColorStop(.55,'#1c1e35');bg.addColorStop(1,'#080914');
      ctx.fillStyle=bg;ctx.fillRect(0,0,1120,640);
      ctx.fillStyle='#ffffff38';
      for(let j=0;j<28;j++)for(let k=0;k<16;k++)ctx.fillRect(20+j*40,20+k*40,2,2);
      ctx.save();
      ctx.translate(827,299);ctx.rotate(-.43+u*.14);
      ctx.globalCompositeOperation='lighter';
      for(let i=0;i<88;i++){
        const p=i/87,r=p*6.28+u*.8;
        ctx.beginPath();
        ctx.ellipse(Math.cos(r)*88,Math.sin(r)*68,165+45*Math.sin(p*6.28+u),36+92*Math.abs(Math.cos(r)),r*(1+idx*.5),0,Math.PI*2);
        ctx.strokeStyle=i%9===0?'#ffffff':accent;
        ctx.globalAlpha=.16+.5*Math.pow(Math.sin(p*9+u),6);
        ctx.lineWidth=i%9===0?2.3:1.6;ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle=accent;ctx.font='600 25px monospace';ctx.fillText('FLOWKI   /   0'+(idx+1),65,200);
      ctx.font='700 111px Inter, Arial';ctx.fillStyle='white';
      ctx.letterSpacing='-6px';
      ctx.fillText(titles[idx],60-36*Math.exp(-u*6),330,575);
      ctx.letterSpacing='0px';
      for(let i=0;i<3;i++){
        ctx.fillStyle=i===current?accent:'#ffffff50';ctx.fillRect(66+i*121,380,108,8);
      }
      $('i').style.left=(t/9*100)+'%';
      slider.value=t;
      $('time').textContent='00:0'+t.toFixed(1);
    }
    function tick(now){
      if(last)t=Math.min(9,t+(now-last)/1000);
      last=now;draw();
      if(t>=9){playing=false;sync()}else raf=requestAnimationFrame(tick);
    }
    function sync(){
      cancelAnimationFrame(raf);last=0;
      play.textContent=playing?'Ⅱ':'▶';
      play.setAttribute('aria-label',playing?'Pause':'Abspielen');
      if(playing&&visible)raf=requestAnimationFrame(tick);
    }
    tabs.forEach((btn,v)=>btn.onclick=()=>{
      variant=v;t=0;scene=-1;
      tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===v));
      clips.forEach((clip,j)=>{const n=cuts[v][j];clip.textContent=titles[n];clip.style.background='linear-gradient(125deg,'+tones[n]+'60,#12141e)'});
      draw();sync();
    });
    tabs[0].onclick();
    play.onclick=()=>{if(t>=9)t=0;playing=!playing;sync()};
    slider.oninput=()=>{t=+slider.value;playing=false;draw();sync()};
    this.observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
    this.stop=()=>{playing=false;sync();draw()};
    this.motion=e=>{playing=Boolean(e.detail);if(playing&&t>=9)t=0;sync()};
    this.pref=reduced;
  }
  connectedCallback(){window.addEventListener('jr-motion',this.motion);this.observer.observe(this);this.pref.addEventListener('change',this.stop)}
  disconnectedCallback(){window.removeEventListener('jr-motion',this.motion);this.observer.disconnect();this.pref.removeEventListener('change',this.stop);this.stop()}
});

