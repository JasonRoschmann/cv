(()=>{
const box=document.getElementById('scene40')
const choices=[...document.querySelectorAll('.switch40 button')]
const scenes=[
 ['Kaufberatung','„Welches Parfum ist alkoholfrei?“','Wer mit einer Frage in den Shop kommt, kennt oft den Produktnamen noch gar nicht.','Ich habe in Shopify 128 Ratgeber über Metafelder mit 60 Düften verbunden. So führt die Antwort auf die Frage direkt zur passenden Kollektion. Ein Beispiel ist Attar, ein Duftöl zum Auftupfen.','Beratung ausprobieren','#beratung',
 '<div class="match40"><div><small>01　/　SUCHANFRAGE</small><strong>Parfum ohne Alkohol</strong></div><i></i><div><small>02　/　RATGEBER</small><strong>Was ist ein Attar?</strong></div><i></i><div><img loading="lazy" src="dk-gold.webp" alt="Zwei Flakons mit Parfumöl"><small>03　/　KOLLEKTION</small><strong>Duftöle zum Auftupfen</strong></div></div>'],
 ['Google Merchant Center','119 Ablehnungen, aber nur drei Produkte?','Im Produktfeed kann ein Fehler mehrere Einträge betreffen. Die Zahl der Ablehnungen sagt wenig darüber aus, wie viele Produkte man bearbeiten muss.','Ich korrigierte die Daten von drei Produkten und überprüfte den Feed erneut. Die Zahl der Ablehnungen sank von 119 auf 8. Für die Kaufmessung glich ich Google Analytics mit Shopify ab.','Kaufmessung ansehen','#feed',
 '<div class="bars40"><small>ABLEHNUNGEN IM PRODUKTFEED</small><div>Vorher <b>119</b></div><i></i><div>Nach der Korrektur <b>8</b></div><i></i><strong>111 weniger</strong></div>'],
 ['Klaviyo × Shopify','Am Handy ausgesucht. Am Laptop war der Warenkorb leer.','4.801 von 6.239 Google-Klicks im ausgewerteten Zeitraum kamen vom Handy. Beim Öffnen der Erinnerungsmail auf einem anderen Gerät ging die Auswahl mitunter verloren.','Ich ersetzte den allgemeinen Warenkorb-Link in Klaviyo durch den persönlichen Checkout-Link. So öffnet die E-Mail wieder die bereits getroffene Auswahl.','Gerätewechsel testen','#beratung',
 '<svg class="transfer40" viewBox="0 0 400 240" role="img" aria-label="Die Auswahl gelangt per E-Mail vom Smartphone zum Laptop" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="22" y="46" width="79" height="136" rx="13"/><path d="M53 56h17M55 170h13M119 110h84" stroke-dasharray="4 9"/><rect x="221" y="63" width="149" height="97" rx="5"/><path d="M221 160h149l16 16H205Z"/><g stroke="#ffda91"><path id="vial40" d="M52 93h19v10l7 6v26H45v-26l7-6zM53 86h17M46 117h31"/><use href="#vial40" x="234"/></g><g class="letter40" fill="#16292a"><rect x="140" y="96" width="42" height="28" rx="4"/><path d="m141 98 20 15 20-15"/></g><g stroke="none" fill="#faf7e9" font-family="sans-serif" font-size="15" text-anchor="middle"><text x="62" y="213">Auswahl</text><text x="294" y="213">Checkout</text></g></svg>']
]
function show(index){
const [type,title,problem,solution,label,url,art]=scenes[index]
choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
box.innerHTML='<div class="media40">'+art+'</div><div class="words40"><small>0'+(index+1)+'　/　'+type+'</small><h4>'+title+'</h4><p>'+problem+'</p><p>'+solution+'</p><a href="'+url+'">'+label+' ↓</a></div>'
if(url==='#feed')box.querySelector('a').onclick=()=>document.getElementById('feed').open=true
}
choices.forEach((button,index)=>button.onclick=()=>show(index))
show(0)
})()