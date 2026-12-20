customElements.define('flow-editor', class extends HTMLElement {
  constructor() {
    super();
    const root=this.attachShadow({mode:'open'});
    const files=['hamburg','strand','gold'].map(id=>'dk-'+id+'.webp');
    const cuts=[[0,1,2],[2,0,1],[1,2,0]];
    const titles=['Hamburg','Fernweh','Flüssiges Gold'];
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
    figure img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
    figure:after{content:'';position:absolute;inset:0;background:linear-gradient(#0006,transparent 35%,#000b);z-index:-1}
    aside{position:absolute;top:8%;left:5%;background:#0009;padding:5px 8px;border-radius:4px}
    figcaption{position:absolute;left:5%;bottom:8%;font:italic 600 9cqw/1 Fraunces,Georgia,serif;letter-spacing:-.06em}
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
      <figure>${files.map(src=>'<img loading="lazy" src="'+src+'" alt="">').join('')}<aside></aside><figcaption></figcaption></figure>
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
    const tabs=[...root.querySelectorAll('nav button')],images=[...root.querySelectorAll('img')];
    const clips=[...root.querySelectorAll('.film')];
    const play=$('footer button'),slider=$('input');
    let t=0,variant=0,playing=!reduced.matches,visible=false,last=0,raf,scene=-1;
    function draw(){
      const part=Math.min(2,Math.floor(t/3)),idx=cuts[variant][part];
      if(part!==scene){
        scene=part;
        images.forEach((img,j)=>img.hidden=j!==idx);
        clips.forEach((clip,j)=>clip.classList.toggle('on',j===part));
        $('aside').textContent='0'+(part+1)+' / 03';
        $('figcaption').textContent=titles[idx];
      }
      images[idx].style.transform=reduced.matches?'none':'scale('+(1.01+.12*(variant===1?1-(t/3-part):t/3-part))+')';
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
      clips.forEach((clip,j)=>clip.style.backgroundImage='url('+files[cuts[v][j]]+')');
      draw();sync();
    });
    tabs[0].onclick();
    play.onclick=()=>{if(t>=9)t=0;playing=!playing;sync()};
    slider.oninput=()=>{t=+slider.value;playing=false;draw();sync()};
    this.observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
    this.stop=()=>{playing=false;sync();draw()};
    this.pref=reduced;
  }
  connectedCallback(){this.observer.observe(this);this.pref.addEventListener('change',this.stop)}
  disconnectedCallback(){this.observer.disconnect();this.pref.removeEventListener('change',this.stop);this.stop()}
});
