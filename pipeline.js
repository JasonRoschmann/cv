customElements.define('automation-demo',class extends HTMLElement{
connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'});
 const examples=[
 ['Malerbetrieb','Stuckrestaurierung','Treppenhaus im Altbau','Aufmaß anfragen','Wie gewinnt man mehr Aufträge für Stuckarbeiten?','Ich würde auf Ihrer Startseite ein restauriertes Treppenhaus zeigen und direkt darunter ein Aufmaß anbieten. Wäre das die richtige Art von Auftrag für Ihren Betrieb?','#eac3a1','<path d="M-10 225V94A104 104 0 0 1 198 94V225M26 225V98A70 70 0 0 1 166 98V225M48 225V110A48 48 0 0 1 144 110V225M215 0V230M245 0V230M252 0V230M0 192H76V166H148V140H221V114H310"/><path stroke-width="8" d="M0 218H94V192H166V166H238V140H310"/>'],
 ['Tischlerei','Einbauschränke','Stauraum unter der Schräge','Planung starten','Wie wird eine Dachschräge zum Einbauschrank?','Mein Entwurf führt vom Beispiel einer ausgebauten Dachschräge zu einer kurzen Anfrage mit Raummaßen. Würde das Ihre Vorbereitung auf den ersten Termin erleichtern?','#d4c098','<path d="M0 204V160L160 14L320 160V204H0M40 204V132L160 26L280 132V204M64 204V121M106 204V83M160 204V26M214 204V83M256 204V121M64 150H256M64 175H256M106 108H214"/><path stroke-width="8" d="M-4 148L160 0L324 148"/>'],
 ['Gartenbau','Terrassenbau','Ein Platz im Grünen','Beratung vereinbaren','Welche Terrasse passt zum Garten?','Ich würde zwei Terrassen mit unterschiedlicher Bepflanzung gegenüberstellen und Interessenten ihr Lieblingsbeispiel zur Anfrage hinzufügen lassen. Welche Variante fragen Ihre Kunden häufig an?','#a6d9bb','<path d="M0 167H320M0 194H320M0 220H320M160 167L0 234M160 167L70 234M160 167V234M160 167L250 234M160 167L320 234M60 167V67M165 167V48M246 167V90"/><circle cx="60" cy="90" r="52"/><circle cx="165" cy="63" r="60"/><circle cx="246" cy="114" r="45"/>']
 ];
 root.innerHTML=`<style>
 :host{display:block;color:#f6f7fa;margin:28px 0 40px;--l:#e1ff52;container-type:inline-size}
 *{box-sizing:border-box}section{border-radius:20px;overflow:hidden;border:1px solid #ffffff20;background:#15191f}
 header,nav,footer,.step{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
 header,footer{padding:18px 22px;justify-content:space-between}
 nav{padding:0 22px 18px;gap:6px}
 small,.step{font:12px/1.5 Consolas,monospace;text-transform:uppercase;letter-spacing:.07em;color:var(--l)}
 button{font:600 14px Inter,sans-serif;background:#21262f;color:#eee;border:1px solid #ffffff20;padding:12px 16px;border-radius:10px;cursor:pointer}
 button[aria-pressed=true],footer button{background:var(--l);color:#141618}
 label{font-size:13px;cursor:pointer}input{accent-color:var(--l)}
 main{display:grid;grid-template-columns:1fr 1.12fr .98fr;background:#383c44;gap:1px;border-block:1px solid #ffffff10}
 article{padding:24px;min-width:0;background:#101319;position:relative}
 .step{color:#b6bdd2;font-size:11px;margin-bottom:18px}
 .step:before{content:'';height:7px;width:7px;border-radius:50%;background:#cbbaff;box-shadow:0 0 12px #b392ff}
 article:nth-child(2){background:#211e20;color:var(--t)}
 svg{display:block;width:100%;margin-bottom:14px;max-height:182px;background:radial-gradient(ellipse at 30% 10%,#ffffff18,transparent)}
 strong{font:700 clamp(19px,2.4cqw,30px)/1.13 Manrope,Inter,sans-serif;letter-spacing:-.04em}
 h3{margin:0 0 10px;font-size:17px;line-height:1.35;letter-spacing:-.02em}
 p{font:15px/1.55 Inter,sans-serif;color:#c4cbd7;margin:12px 0}
 .hint{display:block;font:12px monospace;margin:14px 0;color:#a6aec2}
 .cta{display:block;margin-top:16px;text-decoration:underline;font-size:14px;text-underline-offset:4px}
 footer span{font-size:14px;color:#cfdaea}
 footer button:disabled{background:#272c35;color:#abb2bc;cursor:default}
 @container(max-width:780px){main{grid-template-columns:1fr}header,footer,article{padding:16px}nav{padding:0 16px 16px}button{padding:11px 12px;font-size:13px}svg{max-height:148px}}
 </style><section><header><small>Lokale Demo · Beispieldaten</small><label><input type="checkbox" checked> Leistung bestätigt</label></header><nav></nav><main></main><footer><span role="status"></span><button>Entwurf prüfen</button></footer></section>`;
 const q=s=>root.querySelector(s);let i=0;
 function draw(){
 const [name,topic,headline,action,subject,text,tint,svg]=examples[i],ok=q('input').checked;
 root.host.style.setProperty('--t',tint);
 [...q('nav').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 q('main').innerHTML='<article><div class="step">01 Betrieb</div><strong>'+name+'</strong><span class="hint">Leistung</span><h3>'+(ok?topic:'Angabe fehlt')+'</h3><p>'+(ok?'Diese Leistung soll mehr passende Anfragen erhalten.':'Die Quelle nennt keine konkrete Leistung. Der Ablauf stoppt zur Prüfung.')+'</p></article><article><div class="step">02 Seitenidee</div>'+(ok?'<svg viewBox="0 0 320 228" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'+svg+'</svg><strong>'+headline+'</strong><span class="cta">'+action+' ↗</span>':'<strong>Rückfrage nötig</strong><p>Welche Arbeit soll auf der Website zuerst zu sehen sein?</p>')+'</article><article><div class="step">03 E-Mail-Entwurf</div>'+(ok?'<h3>'+subject+'</h3><p>'+text+'</p>':'<h3>Kein Entwurf erstellt</h3><p>Ergänze die fehlende Information, bevor der nächste Schritt beginnt.</p>')+'</article>';
 q('footer span').textContent=ok?'Prüfung ausstehend · Kein Versand':'Eingangsdaten prüfen';
 q('footer button').disabled=!ok;q('footer button').textContent='Entwurf prüfen';
 if(!document.body.classList.contains('paused')){
 [...root.querySelectorAll('article')].forEach((a,k)=>a.animate([{opacity:.3,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:245,delay:k*65,fill:'backwards',easing:'cubic-bezier(.23,1,.32,1)'}));
 root.querySelectorAll('path,circle').forEach(p=>{const d=p.getTotalLength();p.animate([{strokeDasharray:d,strokeDashoffset:d},{strokeDasharray:d,strokeDashoffset:0}],{duration:850,easing:'ease-out'})});
 }
 }
 examples.forEach(([label],k)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>{i=k;draw()};q('nav').append(b)});
 q('input').onchange=draw;q('footer button').onclick=()=>{q('footer span').textContent='Als geprüft markiert · Nichts versendet';q('footer button').textContent='Geprüft ✓';q('footer button').disabled=true};
 draw();
}
});
