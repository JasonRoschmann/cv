(() => {
 const options = [
  {name:'Attar',choice:'Auftupfen',image:'attar44.jpg',alt:'Duftkumpels · Attar-Kollektion',title:'Attar zum Auftupfen.',copy:'Das alkoholfreie Parfumöl tupfst du direkt auf die Haut. Der Duft bleibt dezent und körpernah.'},
  {name:'Extrait',choice:'Aufsprühen',image:'dk42-4.webp',alt:'Ambra Al Hambra · Extrait de Parfum',title:'Mehr Präsenz.',copy:'Das alkoholhaltige Extrait trägst du als Spray auf. Es verteilt sich feiner und wirkt stärker im Raum.'}
 ];
 class ShopJourney extends HTMLElement {
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`
<style>
:host{display:block;min-width:0;container-type:inline-size;color-scheme:light}
*{box-sizing:border-box}
section{--gold:#e5c688;--ink:#221c14;--paper:#f7f2e7;border-radius:20px;overflow:hidden;background:var(--paper);color:var(--ink);font:15px/1.5 Inter,Arial,sans-serif}
.grid{display:grid;grid-template-columns:46% 54%;align-items:stretch}
figure{margin:0;position:relative;min-height:375px;overflow:hidden;background:#493622}
figure img,figure:after{width:100%;height:100%;position:absolute;inset:0;object-fit:cover}
figure:after{content:'';background:linear-gradient(#1b120ba8,transparent 35%,transparent 55%,#180f06dc)}
figcaption{position:absolute;z-index:1;inset:8%;color:#fff9ed;display:flex;flex-direction:column;justify-content:space-between}
small,legend,.brand{font:600 10px/1.5 Inter,Arial,sans-serif;text-transform:uppercase;letter-spacing:.14em}
.brand{font-size:13px;letter-spacing:.24em}
.name,h3,h4{font-family:Fraunces,Georgia,serif;font-weight:600;letter-spacing:-.045em;line-height:1.04;margin:0;text-wrap:balance}
.name{font-size:clamp(54px,8cqw,102px);font-style:italic;display:block}
article{padding:9%}
article small{color:#75521f}
h3{font-size:clamp(29px,3.8cqw,54px);margin:13px 0 22px}
p{margin:8px 0 0;text-wrap:pretty}
.group{display:flex;gap:6px;flex-wrap:wrap}
button{color:inherit;cursor:pointer;font:600 14px/1.35 Inter,Arial,sans-serif;border:1px solid #ae9d82;background:transparent;border-radius:8px;min-height:46px;padding:12px 15px;flex:1}
button:hover{border-color:currentColor}
button:focus-visible{outline:3px solid #ad7a29;outline-offset:3px}
button[aria-pressed=true]{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.recommend{margin-top:24px;padding-top:22px;border-top:1px solid #d5c9b3}
h4{font-size:clamp(24px,2.4cqw,32px)}
.recommend p{color:#574c3c;max-width:48ch}
.dark{color:var(--paper);background:radial-gradient(ellipse at 75% 100%,#453724,transparent 67%),#1d1915;padding:4.7%}
.dark small{color:var(--gold)}
.dark h3{font-size:clamp(27px,3.3cqw,44px)}
.dark button{border-color:#756854;font-size:13px}
.dark button[aria-pressed=true]{color:#231c12;background:var(--gold);border-color:var(--gold)}
.dark button:hover{border-color:var(--gold)}
.dark p{font-size:14px;color:#e3d8c6;margin-top:18px}
.dark.grid{grid-template-columns:43% 51%;gap:6%;align-items:center}
.devices{display:flex;align-items:center;justify-content:center;min-height:210px}
.phone,.laptop{position:relative;background:var(--paper);color:var(--ink);border:4px solid #12100e;box-shadow:0 0 0 1px #918368,0 12px 22px #0005;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
.phone{border-radius:16px;width:26%;max-width:112px;height:176px;padding:16px 3px 6px}
.phone:before{content:'';position:absolute;top:6px;width:28px;height:5px;border-radius:6px;background:#1d1915}
.devices span{font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:#685233;font-weight:600}
.devices strong{font:600 19px/1.1 Fraunces,Georgia,serif;letter-spacing:-.04em}
.phone img{width:88%;height:75px;object-fit:cover;border-radius:5px}
.link{flex:1;position:relative;border-top:1px dashed var(--gold);margin:0 7px;min-width:24px}
.link svg{position:absolute;left:50%;top:0;transform:translate(-50%,-50%);background:#30271c;color:var(--gold);width:29px;height:24px;padding:3px}
.laptop{width:58%;height:149px;border-radius:10px 10px 2px 2px}
.laptop:after{content:'';position:absolute;width:110%;height:7px;bottom:-11px;background:linear-gradient(90deg,#9b8c75,#e8decd,#9b8c75);border-radius:2px 2px 10px 10px}
.laptop img{width:67%;height:59px;object-fit:cover;border-radius:4px}
.laptop strong{font-size:clamp(16px,2cqw,22px)}
.empty{border:1px dashed #b5a68e;width:62%;font:30px/57px Georgia;color:#816e4f}
footer{padding:13px 5%;font-size:12px;color:#655740;text-align:center}
@container(max-width:780px){
 .grid,.dark.grid{grid-template-columns:100%;gap:0}
 figure{min-height:0;aspect-ratio:1.75}article,.dark{padding:7%}
 .devices{max-width:430px;width:100%;margin:12px auto 0}
 .dark h3{margin-bottom:18px}.phone{min-width:69px}.phone strong{font-size:16px}
}
@container(max-width:380px){button,.dark button{font-size:12px;padding:10px 6px}.dark .group{display:grid;grid-template-columns:100%}.devices span{font-size:9px}.name{font-size:43px}.brand{font-size:10px}.devices{min-height:190px}.laptop strong{font-size:14px}}
figure{background:#f9f2df}figure img{object-fit:contain;background:white;padding:10% 12% 18%}figure:after{background:linear-gradient(transparent 65%,#241709eb)}figure .brand{visibility:hidden}.phone img,.laptop img{object-fit:contain;background:#fff}
@media(max-width:600px){figure img{padding:5% 5% 12%}}
figure img{height:74%;padding:6%;object-fit:contain}figure:after{display:none}figure{background:#24221d}figcaption{inset:0;justify-content:flex-end;align-items:center;text-align:center}.name{display:grid;place-items:center;height:26%;font-size:clamp(26px,4cqw,52px)}figure img[src="attar44.jpg"]{padding:0;object-fit:contain;background:#f8eed9}</style>
<section aria-label="Duftkumpels – interaktive Kaufberatung">
 <div class="grid">
  <figure><img class="hero" loading="lazy" alt=""><figcaption><span class="brand">Duftkumpels</span><span class="name"></span></figcaption></figure>
  <article>
   <small>01　/　Duftberatung</small>
   <h3>Wie trägst du deinen Duft am liebsten auf?</h3>
   <div class="group" role="group" aria-label="Anwendung wählen">${options.map(o=>'<button type="button">'+o.choice+'</button>').join('')}</div>
   <div class="recommend" aria-live="polite"></div>
  </article>
 </div>
 <div class="dark grid">
  <div>
   <small>02　/　Gerätewechsel</small>
   <h3>Am Handy gewählt. Am Laptop noch da?</h3>
   <div role="group" aria-label="Link in der Erinnerungsmail wählen" class="group"><button type="button">Warenkorb-Link</button><button type="button">Persönlicher Checkout</button></div>
   <p role="status"></p>
  </div>
  <div class="devices" aria-hidden="true">
   <div class="phone"><span>Handy</span><img loading="lazy" alt=""><strong></strong></div>
   <div class="link"><svg viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="1" width="22" height="16" rx="2"/><path d="M2 3l10 7L22 3"/></svg></div>
   <div class="laptop"></div>
  </div>
 </div>
 <footer>Interaktive Demo mit Beispieldaten · Keine Bestellung, keine E-Mail</footer>
</section>`;
   const find=s=>root.querySelector(s),buttons=[...root.querySelectorAll('button')];
   const pref=matchMedia('(prefers-reduced-motion: reduce)');
   let selected=0,personal=true,run=!pref.matches;
   const cancel=()=>root.querySelectorAll('*').forEach(el=>el.getAnimations().forEach(a=>a.cancel()));
   const animate=(selector,from,duration=320,delay=0)=>{
    if(run)find(selector).animate([from,{opacity:1,transform:'none'}],{duration,delay,fill:'backwards',easing:'cubic-bezier(.23,1,.32,1)'});
   };
   const update=(choice,transition=true)=>{
    cancel();
    const item=options[selected];
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i<2?i===selected:i===2+Number(personal))));
    if(choice){
     find('.hero').src=item.image;
     find('.hero').alt=item.alt;
     find('.name').textContent=item.name;
     find('.recommend').innerHTML='<h4>'+item.title+'</h4><p>Meine Empfehlung für dich – <b>'+item.name+'</b>. '+item.copy+'</p>';
     find('.phone img').src=item.image;
     find('.phone strong').textContent=item.name;
     if(transition){
      animate('.hero',{opacity:.6,transform:'scale(1.05)'},500);
      animate('.name',{opacity:0,transform:'translateY(12px)'});
      animate('.recommend',{opacity:0,transform:'translateY(6px)'});
     }
    }
    find('.laptop').innerHTML=personal?'<span>Checkout</span><img alt="" src="'+item.image+'"><strong>1 × '+item.name+'</strong>':'<span>Warenkorb</span><div class="empty">0</div><strong>Keine Artikel</strong>';
    find('[role=status]').textContent=personal?'Der persönliche Link in der Klaviyo-Mail öffnet den begonnenen Checkout. Deine Auswahl bleibt erhalten – einmal '+item.name+'.':'Der alte Link öffnet den lokalen Warenkorb des Laptops. In diesem Beispiel fehlt dort dein '+item.name+' vom Handy.';
    if(transition&&run){
     find('.link svg').animate([{opacity:0,transform:'translate(-120%,-50%)'},{opacity:1,transform:'translate(-50%,-50%)'}],{duration:280,easing:'ease-out'});
     animate('.laptop',{opacity:.4,transform:'translateX(-5px)'},300,120);
    }
   };
   buttons.forEach((btn,i)=>btn.onclick=()=>{
    if(btn.getAttribute('aria-pressed')==='true')return;
    if(i<2)selected=i;else personal=i===3;
    update(i<2);
   });
   this.motion=e=>{run=e.type==='jr-motion'?Boolean(e.detail):!pref.matches;if(!run)cancel()};
   this.attach=()=>{window.addEventListener('jr-motion',this.motion);pref.addEventListener('change',this.motion)};
   this.detach=()=>{window.removeEventListener('jr-motion',this.motion);pref.removeEventListener('change',this.motion);cancel()};
   update(true,false);
  }
  connectedCallback(){this.attach()}
  disconnectedCallback(){this.detach()}
 }
 if(!customElements.get('shop-journey'))customElements.define('shop-journey',ShopJourney);
})();
