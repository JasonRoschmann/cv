(()=>{
const box=document.getElementById('scene40')
const choices=[...document.querySelectorAll('.switch40 button')]
const scenes=[
 ['Kaufberatung','„Welches Parfum ist alkoholfrei?“','Wer mit einer Frage in den Shop kommt, kennt oft den Produktnamen noch gar nicht.','Ich habe in Shopify 128 Ratgeber über Metafelder mit 60 Düften verbunden. So führt die Antwort auf die Frage direkt zur passenden Kollektion. Ein Beispiel ist Attar, ein Duftöl zum Auftupfen.','Originalratgeber öffnen','https://duftkumpels.shop/blogs/news/parfum-ohne-alkohol',
 '<div class="match40"><div><small>01　/　SUCHANFRAGE</small><strong>Parfum ohne Alkohol</strong></div><i></i><div><small>02　/　RATGEBER</small><strong>Alkoholfreies Parfum kaufen</strong></div><i></i><div><small>03　/　KOLLEKTION</small><strong>Attar · Duftöle zum Auftupfen</strong></div></div>'],
 ['Google Merchant Center','119 Ablehnungen, aber nur drei Produkte?','Im Produktfeed kann ein Fehler mehrere Einträge betreffen. Die Zahl der Ablehnungen sagt wenig darüber aus, wie viele Produkte man bearbeiten muss.','Ich korrigierte die Daten von drei Produkten und überprüfte den Feed erneut. Die Zahl der Ablehnungen sank von 119 auf 8. Für die Kaufmessung glich ich Google Analytics mit Shopify ab.','Kaufmessung ansehen','#feed',
 '<div class="bars40"><small>ABLEHNUNGEN IM PRODUKTFEED</small><div>Vorher <b>119</b></div><i></i><div>Nach der Korrektur <b>8</b></div><i></i><strong>111 weniger</strong></div>'],
 ['Klaviyo × Shopify','Am Handy ausgesucht. Am Laptop war der Warenkorb leer.','4.801 von 6.239 Google-Klicks im ausgewerteten Zeitraum kamen vom Handy. Beim Öffnen der Erinnerungsmail auf einem anderen Gerät ging die Auswahl mitunter verloren.','Ich ersetzte den allgemeinen Warenkorb-Link in Klaviyo durch den persönlichen Checkout-Link. So öffnet die E-Mail wieder die bereits getroffene Auswahl.','Gerätewechsel testen','#beratung',
 '<div class="handoff42"><img class="checkout42" src="dk-hamburg.webp" loading="lazy" alt="Ausgewählter Flakon in Hamburg"><strong>Vom Handy zum Laptop</strong><span>Auswahl → E-Mail → Checkout</span></div>']
]
function show(index){
const [type,title,problem,solution,label,url,art]=scenes[index]
choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
box.innerHTML='<div class="media40">'+art+'</div><div class="words40"><small>0'+(index+1)+'　/　'+type+'</small><h4>'+title+'</h4><p>'+problem+'</p><p>'+solution+'</p><a href="'+url+'">'+label+(index===0?' ↗':' ↓')+'</a></div>'
if(url==='#feed')box.querySelector('a').onclick=()=>document.getElementById('feed').open=true
}
choices.forEach((button,index)=>button.onclick=()=>show(index))
show(0)
})()