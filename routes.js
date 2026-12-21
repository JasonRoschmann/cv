const pages={"top":"index.html","auswahl":"projekte.html","duftblick":"duftkumpels.html","at-video":"atopicv.html","nk":"websites.html","club":"flowki-club.html","studio":"flowki-studio.html","joker":"jokersystems.html","knowledge":"knowledge-factory.html","lab":"fluid.html","chat":"konsole.html","match":"stellenabgleich.html","skills":"kompetenzen.html","unterlagen":"pdfs.html","werdegang":"lebenslauf.html","kontakt":"kontakt.html","google":"duftkumpels.html#google","github":"flowki-studio.html","nexus":"fluid.html","projekte":"projekte.html","home":"index.html","zuerich":"kontakt.html","tibia":"tibia.html","idle":"idle.html","agenturportal":"agenturportal.html","seo":"seo.html","hermes":"hermes.html","mcp":"mcp.html","akquise":"akquise.html","pim":"pim.html","export":"export.html","matching":"matching.html","hermes-studio":"hermes-studio.html","agentur":"agentur.html","veil":"veil.html","angeln":"angeln.html","minjae":"minjae.html","licht":"licht.html","video":"video.html","veo":"veo.html","labor":"labor.html","aurora":"aurora.html","jasonos":"jasonos.html"}, titles={"top":"Profil","auswahl":"Projektarchiv","chat":"Fragen stellen","match":"Stellenabgleich","skills":"Kompetenzen","unterlagen":"Original-PDFs","werdegang":"Lebenslauf","kontakt":"Kontakt","google":"Suchdaten & Werbebudget","tibia":"Empire Tibia","knowledge":"Knowledge Factory","club":"FlowKI Club","studio":"FlowKI Studio","duftblick":"Duftkumpels","joker":"JokerSystems · MCP","nk":"100+ Websites","at-video":"AtopicV","idle":"Idle-Rollenspiel","agenturportal":"Agenturportal","seo":"SEO-Cockpit","hermes":"Hermes-Projektbrett","mcp":"MCP Starter","akquise":"KI-Automation im Vertrieb","pim":"Produktdaten-Assistent","export":"Shopify-Export","matching":"Job-Matching","hermes-studio":"Hermes Studio","agentur":"KI-Agenturseite","veil":"VEIL","angeln":"Produktkampagne für Angelbedarf","minjae":"Min-jae","licht":"EinFunkeLicht","video":"Automatisierter Videoschnitt","veo":"Veo-Filmwerkstatt","labor":"Zeitreihen-Labor","lab":"Fluid","aurora":"Aurora","jasonos":"JasonOS"}, works=[{"id":"duftblick","title":"Duftkumpels","summary":"Wie ich 128 Ratgeber mit 60 Düften verknüpfte und die Auswahl beim Wechsel vom Handy zum Laptop erhielt.","tools":"Shopify, Klaviyo, JSON-LD","category":"Commerce","status":"Mandat","headline":"Die Kaufberatung führt von der Suche bis zur passenden Duftart.","body":"","steps":""},{"id":"akquise","title":"KI-Automation im Vertrieb","summary":"Vom Angebot eines Betriebs zum prüfbaren Website-Entwurf. Probiere den Ablauf für drei Branchen aus.","tools":"Sprachmodelle, B2B","category":"KI","status":"Eigenes Werkzeug","headline":"Ein konkreter Gesprächseinstieg","body":"Als Beispiel dient ein Malerbetrieb mit dem Spezialgebiet Stuckrestaurierung. Der Entwurf führt vom historischen Treppenhaus zur Anfrage für ein Aufmaß. Fehlen verlässliche Angaben, prüft ein Mensch den Fall.","steps":"Angebot prüfen|Seite skizzieren|Anschreiben entwerfen"},{"id":"knowledge","title":"Knowledge Factory","summary":"Im internen Entwicklungsprojekt führen Recherche und Angebotsplanung zum Kreativbriefing. Ein Pilot zur Duftbranche umfasst fünf Videokonzepte im Entwurfsstadium.","tools":"n8n, Supabase, Content-Workflows","category":"KI","status":"Entwicklung","headline":"Was muss vor der ersten Aufnahme klar sein?","body":"Für den Pilot ordnete ich Recherche und Angebotsplanung in fünf unterschiedliche Videokonzepte für die Duftbranche. Die Entwürfe verbinden eine Frage der Zielgruppe mit einer Bildidee und einer nächsten Handlung.","steps":"Recherche|Angebot|Briefing"},{"id":"at-video","title":"AtopicV","summary":"Der mobile Entwurf stellt vier Wirkstoffe vor und führt zur Vormerkung. Zwölf Liquid-Abschnitte machen das Layout wiederverwendbar. In Entwicklung.","tools":"Liquid, Shopify","category":"Commerce","status":"Entwurf","headline":"Vier Wirkstoffe, ein Produkt und zwei Entscheidungspfade.","body":"","steps":""},{"id":"seo","title":"SEO-Cockpit","summary":"Was muss zuerst repariert werden? Suchanfragen, Ladezeiten und Produktdaten mehrerer Shops in einem Bericht.","tools":"Python, GA4, Bing, Search Console, CrUX","category":"Commerce","status":"Werkzeug","headline":"Sichtbarkeit und Ladezeit zusammen lesen","body":"Eine schwache Seite kann ein Inhaltsproblem oder ein technisches Problem haben. Im Bericht stehen Suchanfragen aus Google und Bing neben Nutzungsdaten aus GA4, Felddaten aus CrUX und einer Prüfung des aktuellen Markups.","steps":"Quellen verbinden|Markup prüfen|Bericht je Shop"},{"id":"pim","title":"Produktdaten-Assistent","summary":"Der Pilot für AtopicV legt Vorschläge für Produktdaten neben einer lesbaren Änderungsansicht ab. So kann das Team vor der Übernahme prüfen, was sich ändert.","tools":"Python, Shopify, JSON","category":"Commerce","status":"Pilot","headline":"Was würde ein Import überschreiben?","body":"Ich speichere den maschinenlesbaren Vorschlag als JSON und die Unterschiede als Markdown. Damit lässt sich derselbe Vorschlag im Programm weiterverwenden und im Team lesen.","steps":"Vorschlag erstellen|Änderungen vergleichen|Freigabe prüfen"},{"id":"studio","title":"FlowKI Studio","summary":"Im Teamprojekt habe ich Schnittvarianten, Feedback und Freigabe in der Vorschau verbunden. Vor dem Versand werden die Veröffentlichungsrechte erneut geprüft.","tools":"Videobearbeitung, Workflow-Entwicklung","category":"Medien","status":"Teamprojekt","headline":"Untertitel und Schnitt im tatsächlichen Bildausschnitt prüfen.","body":"","steps":""},{"id":"joker","title":"JokerSystems · MCP","summary":"Vier Werkzeuge machen das deutsche FlowKI-Magazin direkt in Claude durchsuchbar. Der Server liest aktuelle Artikel aus acht Themenbereichen. Ein Smoke-Test prüft die Anbindung.","tools":"MCP, Node.js","category":"KI","status":"Open Source","headline":"Vier Werkzeuge für den Zugriff auf Fachartikel.","body":"","steps":""},{"id":"club","title":"FlowKI Club","summary":"Als Mitgründer moderiere ich Treffen und verbinde das Magazin mit einem Discord-Bot. Newsletter-Anmeldung und Bestätigung sind getrennt messbar.","tools":"Claude API, Discord, Plausible","category":"KI","status":"Mitgründer","headline":"Aus einer Frage beim Treffen wird ein gemeinsames Projekt.","body":"","steps":""},{"id":"nk","title":"100+ Websites","summary":"Über 100 Kundenwebsites außerhalb von Shopify. Mein letzter Auftrag war eine zweisprachige Website mit Übergabe der Artikelauswahl an das Kontaktformular.","tools":"Next.js, TypeScript, Playwright","category":"Web","status":"Kundenarbeit","headline":"Vom ersten Briefing zur getesteten Anfrage.","body":"","steps":""},{"id":"agenturportal","title":"Agenturportal","summary":"Im Team entwickeln wir einen Ablauf vom Kundenauftrag über Vorschläge mehrerer KI-Agenten bis zur menschlichen Freigabe und Auslieferung. Prototyp.","tools":"KI-Agenten, Modellvergleich","category":"KI","status":"Teamprototyp","headline":"Wer entscheidet über die Auslieferung?","body":"In unserem Entwurf erzeugen mehrere Agenten Alternativen zum selben Auftrag. Die Redaktion vergleicht die Vorschläge und wählt aus, welche Fassung an den Kunden gehen kann.","steps":"Briefing|Modellvergleich|Freigabe"},{"id":"export","title":"Shopify-Export","summary":"Ein internes Werkzeug lädt Shopinhalte über die Admin API zur lokalen Auswertung herunter.","tools":"Shopify Admin API","category":"Commerce","status":"Werkzeug","headline":"Eine Arbeitskopie für die Analyse","body":"Die Schnittstelle liefert den Inhalt aus dem Shop. Mit dem lokalen Export kann ich Produkttexte und Verlinkungen wiederholt untersuchen, ohne für jede neue Fragestellung auf die Live-Ansicht zurückzugreifen.","steps":"Admin API lesen|Inhalte exportieren|Lokal auswerten"},{"id":"mcp","title":"MCP Starter","summary":"Ein öffentlicher deutschsprachiger Leitfaden führt vom ersten eigenen Server bis zur Fehlersuche. Checklisten unterstützen bei Konfiguration und Betrieb.","tools":"MCP, Dokumentation","category":"KI","status":"Open Source","headline":"Was tun, wenn der erste Aufruf scheitert?","body":"Ich habe den Einstieg in deutscher Sprache dokumentiert und den ersten Aufruf mit einem Werkzeugkatalog und einer Checkliste zur Fehlersuche verknüpft.","steps":"Einrichtung|Erster Aufruf|Fehlersuche"},{"id":"hermes","title":"Hermes-Projektbrett","summary":"Ein Dashboard-Plugin bündelt die Aufgaben eines Teams. Sichtbare Projektfilter und eine Zeitleiste helfen bei der Zuordnung.","tools":"Hermes Agent, Dashboard","category":"Software","status":"Plugin","headline":"Welche Aufgabe gehört zu welchem Projekt?","body":"Das Brett stellt den Projektfilter in den Vordergrund. Auf der Zeitleiste kann das Team nachvollziehen, welche Arbeiten parallel laufen und wie sie sich einem Vorhaben zuordnen lassen.","steps":"Projekt wählen|Aufgaben gruppieren|Zeitraum prüfen"},{"id":"hermes-studio","title":"Hermes Studio","summary":"Beitrag zur bestehenden Oberfläche. Ich überarbeitete die Aufgabenansicht, damit eine Warnmeldung unbetroffene Kennzahlen sichtbar lässt.","tools":"UI, Regressionstests","category":"Software","status":"UI-Beitrag","headline":"Ein Alarm verdeckte die Zahlen, die weiter galten.","body":"Ich begrenzte den Warnzustand auf den betroffenen Bereich und überarbeitete die deutsche Aufgabenansicht. Ein Test sollte dasselbe Verhalten zeigen, unabhängig von seiner lokalen Umgebung.","steps":"Problem eingrenzen|Ansicht anpassen|Regression prüfen"},{"id":"matching","title":"Job-Matching","summary":"Mein internes Werkzeug bewertet Stellen aus mehreren Schnittstellen. Ich verglich Modellurteile mit unabhängig erstellten Referenzbewertungen und ergänzte einen Rückbau für fehlerhafte Updates.","tools":"Python, Linux, Evals","category":"KI","status":"Internes Werkzeug","headline":"Woran erkenne ich eine bessere Bewertung?","body":"Für den Vergleich trennte ich die vorab erstellten Referenzurteile von den Modellantworten. So lassen sich abweichende Entscheidungen untersuchen. Für fehlerhafte Aktualisierungen gibt es einen Rückweg zur vorherigen Fassung.","steps":"Referenz bilden|Urteile vergleichen|Änderung prüfen"},{"id":"video","title":"Automatisierter Videoschnitt","summary":"Ein Prototyp kombiniert mehrere ergänzende Bildsequenzen mit einem gesprochenen Text. Bildwechsel erfolgen als harte Schnitte.","tools":"B-Roll, Voice-over","category":"Medien","status":"Prototyp","headline":"Wie erzählt das Bild mit?","body":"Die Stimme gibt die Reihenfolge vor. Für jeden Abschnitt wird eine ergänzende Einstellung gewählt. Ein harter Schnitt wechselt die Szene, während der gesprochene Text weiterläuft.","steps":"Sprechtext|B-Roll|Schnitt"},{"id":"veo","title":"Veo-Filmwerkstatt","summary":"In einer Versuchsreihe entstanden Skripte für Szenenfolgen mit wiederkehrenden Figuren und verschiedene Fassungen eines Tanzclips.","tools":"Veo, Python","category":"Medien","status":"Experiment","headline":"Was bleibt über mehrere Szenen gleich?","body":"Ich trennte wiederkehrende Figurenmerkmale von Bewegung und Einstellung. So lassen sich mehrere Fassungen derselben Szene vergleichen, ohne bei jedem Durchlauf das gesamte Konzept zu ändern.","steps":"Figur definieren|Szene variieren|Fassungen vergleichen"},{"id":"licht","title":"EinFunkeLicht","summary":"Ein deutschsprachiges Kurzvideoformat über Grenzen, Beziehungen und Neuanfänge. Eine interne Startseite bündelt Produktion und redaktionelle Planung.","tools":"TikTok, Redaktion","category":"Medien","status":"Eigenes Format","headline":"Ein Gedanke pro Kurzvideo","body":"Ich ordne Themen, Entwürfe und Produktionsstände im selben Arbeitsbereich. Aus wiederkehrenden Fragen zu Grenzen und Neuanfängen entstehen eigenständige Folgen.","steps":"Thema wählen|Text verdichten|Folge planen"},{"id":"angeln","title":"Produktkampagne für Angelbedarf","summary":"Freie Arbeitsprobe mit realen Produktdaten. Prospekt, Anzeigen, Posts und Reel-Storyboard greifen denselben Angebotsplan auf. Kein Kundenauftrag.","tools":"Redaktionsplanung, Social Ads","category":"Medien","status":"Arbeitsprobe","headline":"Ein Angebot für vier Formate","body":"Der Prospekt bietet Platz zum Vergleichen. Die Anzeige stellt ein Produkt heraus. Der Social Post erklärt einen Anwendungsfall. Im Storyboard wird daraus eine Folge von Einstellungen.","steps":"Angebot wählen|Format anpassen|Reel planen"},{"id":"minjae","title":"Min-jae","summary":"Das Konzept einer virtuellen K-Beauty-Creatorin verbindet Markenführung für Kurzvideos mit einer Prüfung der Affiliate-Links.","tools":"KI-Content, Affiliate-Marketing","category":"Medien","status":"Konzept","headline":"Wiedererkennung von Clip zu Clip","body":"Ich bündelte Vorgaben zu Bildsprache und Rollenprofil einer virtuellen Creatorin. Eine separate Linkprüfung ergänzt die redaktionelle Arbeit, damit ein Beitrag auf ein erreichbares Angebot verweist.","steps":"Profil|Kurzvideo|Linkprüfung"},{"id":"agentur","title":"KI-Agenturseite","summary":"Der Website-Prototyp kombiniert einen filmischen Einstieg mit einem auf den Mauszeiger reagierenden Kristall und einer animierten Anfragefläche.","tools":"Motion Design, Interaktion","category":"Web","status":"Prototyp","headline":"Wie viel Bewegung verträgt eine Anfrage?","body":"Ich erprobte die Reaktion eines Kristalls auf Zeigerbewegungen. Die Geste gehört zum Einstieg. Im Anfragebereich führt die Bewegung anschließend zum Eingabefeld.","steps":"Filmischer Einstieg|Kristall bewegen|Anfrage öffnen"},{"id":"veil","title":"VEIL","summary":"Eine interaktive Konzeptstudie zeigt, wie ein Produkt zum Schutz der Privatsphäre beim Streaming aussehen könnte. Das gezeigte Produkt ist eine Simulation.","tools":"UX, Prototyping","category":"Web","status":"Konzept","headline":"Privatsphäre im Livestream","body":"Die Studie macht sichtbar, wie eine Schutzfunktion im laufenden Stream aussehen könnte. Die Oberfläche lässt sich als Produktidee beurteilen. Sie bietet keinen aktiven Schutz.","steps":"Streamansicht|Hinweis|Vorschau"},{"id":"labor","title":"Zeitreihen-Labor","summary":"Ein lokaler Forschungsprototyp vergleicht eine feste Regel für gleitende Durchschnitte mit einer einfachen Haltestrategie auf historischen Kursdaten.","tools":"Zeitreihen, Backtesting","category":"Software","status":"Lokale Forschung","headline":"Eine Regel braucht einen Vergleich","body":"Der Versuchsaufbau stellt einer festgelegten Handelsregel das einfache Halten im gleichen Zeitraum gegenüber. Ich nutze historische Daten und einen lokalen Testbetrieb. Daraus leite ich keine Renditeprognose ab.","steps":"Historie|Regel anwenden|Referenz vergleichen"},{"id":"tibia","title":"Empire Tibia","category":"Games","summary":"Privates MMORPG-Serverprojekt im Testbetrieb 2026. Ich prüfte Nachrichten zwischen Client und Server sowie die Erreichbarkeit von Questobjekten.","tools":"OTClient, TFS, Lua, MySQL, Docker Compose, Python","status":"Privater Testbetrieb","headline":"Questobjekte müssen im Spiel erreichbar sein.","body":"","steps":""},{"id":"idle","title":"Idle-Rollenspiel","summary":"Ein experimentelles Mehrspielerprojekt mit Gerätetests und dokumentierten Prüfständen.","tools":"Game Development, QA","category":"Games","status":"Spieleprototyp","headline":"Vom Entwicklungsstand zum Gerätetest","body":"Ich arbeitete an einem Idle-Rollenspiel mit Mehrspielerfunktionen. Für die Tests wurden Builds und ihre Prüfstände dokumentiert, damit sich Beobachtungen einer konkreten Fassung zuordnen lassen.","steps":"Build|Gerätetest|Prüfstand"},{"id":"lab","title":"Fluid","category":"Games","summary":"Interaktive Strömungssimulation mit Druck, Wirbeln und Bloom. Die frühere JasonOS-Fassung mit der grünen Nexus-Palette.","tools":"WebGL, GLSL, JavaScript","status":"Interaktive Grafik","headline":"Ziehe mit der Maus oder dem Finger durch die Farbe.","body":"","steps":""},{"id":"aurora","title":"Aurora","category":"Games","summary":"Eine interaktive Lichtstudie mit drei Farbwelten. Zeiger, Touch oder Pfeiltasten bewegen die Lichtbänder.","tools":"WebGL, Canvas, GLSL","status":"Interaktive Grafik","headline":"Ein Experiment mit Licht und Bewegung.","body":"","steps":""},{"id":"jasonos","title":"JasonOS","category":"Web","summary":"Dieses Portfolio verbindet meine Projektdokumentation mit einer lokalen Suche und interaktiven Arbeitsproben. Jede Ansicht hat ihre eigene Adresse.","tools":"JavaScript, GitHub Pages, Playwright, Web Components","status":"Eigenes Produkt","headline":"Vom Projektordner zum durchsuchbaren Portfolio","body":"Ich ordne jedem Projekt passende Medien, Aufgaben und Werkzeuge zu. Die Konsole sucht lokal in diesen Einträgen. Browserprüfungen kontrollieren Navigation, Formulare und PDF-Downloads.","steps":"Projekte erfassen|Seiten bauen|Navigation testen"}];
const current=document.body.dataset.page;
const el=id=>document.getElementById(id);
const motion=matchMedia('(prefers-reduced-motion:no-preference)');
let paused=!motion.matches;
try{const preference=sessionStorage.getItem('jros.motion');if(preference)paused=preference==='off'}catch{}
document.body.classList.toggle('paused',paused);
if(['top','auswahl'].includes(current)&&Object.hasOwn(pages,location.hash.slice(1))&&pages[location.hash.slice(1)]!==pages[current])location.replace(pages[location.hash.slice(1)]);
document.body.insertAdjacentHTML('afterbegin',"<div id=\"progress\"></div><svg style=\"display:none\" aria-hidden=\"true\"><symbol id=\"ic-panel-left\" viewBox=\"0 0 24 24\"><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M9 3v18\" /></symbol><symbol id=\"ic-search\" viewBox=\"0 0 24 24\"><path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" /></symbol><symbol id=\"ic-files\" viewBox=\"0 0 24 24\"><path d=\"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8\" />\n  <path d=\"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z\" />\n  <path d=\"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1\" /></symbol><symbol id=\"ic-user-round\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"5\" />\n  <path d=\"M20 21a8 8 0 0 0-16 0\" /></symbol><symbol id=\"ic-code-xml\" viewBox=\"0 0 24 24\"><path d=\"m18 16 4-4-4-4\" />\n  <path d=\"m6 8-4 4 4 4\" />\n  <path d=\"m14.5 4-5 16\" /></symbol><symbol id=\"ic-briefcase-business\" viewBox=\"0 0 24 24\"><path d=\"M12 12h.01\" />\n  <path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\" />\n  <path d=\"M22 13a18.15 18.15 0 0 1-20 0\" />\n  <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" /></symbol><symbol id=\"ic-panels-top-left\" viewBox=\"0 0 24 24\"><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M3 9h18\" />\n  <path d=\"M9 21V9\" /></symbol><symbol id=\"ic-message-square-text\" viewBox=\"0 0 24 24\"><path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\" />\n  <path d=\"M7 11h10\" />\n  <path d=\"M7 15h6\" />\n  <path d=\"M7 7h8\" /></symbol><symbol id=\"ic-scan-text\" viewBox=\"0 0 24 24\"><path d=\"M3 7V5a2 2 0 0 1 2-2h2\" />\n  <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" />\n  <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" />\n  <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" />\n  <path d=\"M7 8h8\" />\n  <path d=\"M7 12h10\" />\n  <path d=\"M7 16h6\" /></symbol><symbol id=\"ic-mail\" viewBox=\"0 0 24 24\"><path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" />\n  <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" /></symbol><symbol id=\"ic-download\" viewBox=\"0 0 24 24\"><path d=\"M12 15V3\" />\n  <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />\n  <path d=\"m7 10 5 5 5-5\" /></symbol><symbol id=\"ic-git-branch\" viewBox=\"0 0 24 24\"><path d=\"M15 6a9 9 0 0 0-9 9V3\" />\n  <circle cx=\"18\" cy=\"6\" r=\"3\" />\n  <circle cx=\"6\" cy=\"18\" r=\"3\" /></symbol><symbol id=\"ic-terminal\" viewBox=\"0 0 24 24\"><path d=\"M12 19h8\" />\n  <path d=\"m4 17 6-6-6-6\" /></symbol><symbol id=\"ic-command\" viewBox=\"0 0 24 24\"><path d=\"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3\" /></symbol><symbol id=\"ic-chevron-down\" viewBox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\" /></symbol><symbol id=\"ic-x\" viewBox=\"0 0 24 24\"><path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" /></symbol><symbol id=\"ic-menu\" viewBox=\"0 0 24 24\"><path d=\"M4 5h16\" />\n  <path d=\"M4 12h16\" />\n  <path d=\"M4 19h16\" /></symbol><symbol id=\"ic-arrow-up-right\" viewBox=\"0 0 24 24\"><path d=\"M7 7h10v10\" />\n  <path d=\"M7 17 17 7\" /></symbol><symbol id=\"ic-folder-open\" viewBox=\"0 0 24 24\"><path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" /></symbol><symbol id=\"ic-orbit\" viewBox=\"0 0 24 24\"><path d=\"M20.341 6.484A10 10 0 0 1 10.266 21.85\" />\n  <path d=\"M3.659 17.516A10 10 0 0 1 13.74 2.152\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />\n  <circle cx=\"19\" cy=\"5\" r=\"2\" />\n  <circle cx=\"5\" cy=\"19\" r=\"2\" /></symbol><symbol id=\"ic-map-pin\" viewBox=\"0 0 24 24\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" />\n  <circle cx=\"12\" cy=\"10\" r=\"3\" /></symbol><symbol id=\"ic-book-open\" viewBox=\"0 0 24 24\"><path d=\"M12 5v16\" />\n  <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" /></symbol><symbol id=\"ic-circle-check\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"m16 9-5.5 5.5L8 12\" /></symbol><symbol id=\"ic-play\" viewBox=\"0 0 24 24\"><path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /></symbol><symbol id=\"ic-pause\" viewBox=\"0 0 24 24\"><rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" />\n  <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /></symbol></svg>\n<a class=\"skip\" href=\"#content\">Zum Inhalt</a>\n<div class=\"bar\"><button id=\"menuToggle\" aria-controls=\"explorer\" aria-label=\"Menü öffnen\" aria-expanded=\"false\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-panel-left\"/></svg></button><a href=\"index.html\" data-to=\"top\" class=\"brand\"><img src=\"jr.svg\" alt=\"JR\"><b>Jason<span>OS</span></b></a>\n<button id=\"searchOpen\" data-command aria-label=\"Suche öffnen\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-search\"/></svg><span>Projekte durchsuchen</span><kbd>Ctrl K</kbd></button>\n<small class=\"city\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-map-pin\"/></svg> Hamburg <time></time></small><button id=\"pause\" title=\"Bewegung umschalten\">Ⅱ</button></div>\n<div class=\"shelf\"><a href=\"index.html\" data-to=\"top\" title=\"Profil\" aria-label=\"Profil\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-files\"/></svg></a><button data-command aria-label=\"Suchen\" title=\"Suchen\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-search\"/></svg></button><a href=\"konsole.html\" data-to=\"chat\" title=\"Konsole\" aria-label=\"Konsole\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-terminal\"/></svg></a><a href=\"fluid.html\" data-to=\"lab\" title=\"Fluid\" aria-label=\"Fluid\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-orbit\"/></svg></a><a href=\"https://github.com/JasonRoschmann\" aria-label=\"GitHub\" title=\"GitHub\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-git-branch\"/></svg></a></div>\n<button id=\"veil\" aria-label=\"Menü schließen\" tabindex=\"-1\" hidden></button>\n<aside id=\"explorer\" aria-label=\"Seitenmenü\">\n<a class=\"identity\" href=\"index.html\" data-to=\"top\"><img src=\"jason-studio.webp\" alt=\"\"><div><b>Jason Roschmann</b><span>Hamburg · Remote</span></div></a>\n<details open><summary><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-chevron-down\"/></svg> Explorer</summary><nav aria-label=\"Hauptmenü\"><a href=\"index.html\" data-to=\"top\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-user-round\"/></svg>Profil</a><a href=\"projekte.html\" data-to=\"auswahl\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-panels-top-left\"/></svg>Alle Projekte (29)</a><a href=\"kompetenzen.html\" data-to=\"skills\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-code-xml\"/></svg>Kompetenzen</a><a href=\"lebenslauf.html\" data-to=\"werdegang\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-briefcase-business\"/></svg>Werdegang</a><a href=\"konsole.html\" data-to=\"chat\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-message-square-text\"/></svg>Fragen stellen</a><a href=\"stellenabgleich.html\" data-to=\"match\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-scan-text\"/></svg>Stellenabgleich</a><a href=\"pdfs.html\" data-to=\"unterlagen\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-download\"/></svg>PDFs</a><a href=\"kontakt.html\" data-to=\"kontakt\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-mail\"/></svg>Kontakt</a><a href=\"fluid.html\" data-to=\"lab\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-orbit\"/></svg>Fluid</a></nav></details>\n<details open><summary><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-chevron-down\"/></svg> Projekte</summary><nav aria-label=\"Projektmenü\"><a href=\"duftkumpels.html\" data-to=\"duftblick\"><img src=\"dk42-1.webp\" alt=\"\">Duftkumpels</a><a href=\"akquise.html\" data-to=\"akquise\"><img src=\"pipeline.webp\" alt=\"\">KI-Automation</a><a href=\"knowledge-factory.html\" data-to=\"knowledge\"><img src=\"knowledge.webp\" alt=\"\">Knowledge Factory</a><a href=\"atopicv.html\" data-to=\"at-video\"><img src=\"serum-002.jpg\" alt=\"\">AtopicV</a><a href=\"flowki-studio.html\" data-to=\"studio\"><img src=\"studio.webp\" alt=\"\">FlowKI Studio</a><a href=\"jokersystems.html\" data-to=\"joker\"><span class=\"codebadge\">JS</span>JokerSystems</a><a href=\"https://discord.gg/zbnPpsf7cc\" target=\"_blank\" rel=\"noopener noreferrer\"><img src=\"flowki44.png\" style=\"border-radius:50%;object-fit:cover\" alt=\"\">FlowKI Discord ↗</a><a href=\"websites.html\" data-to=\"nk\"><span class=\"codebadge\">&lt;/&gt;</span>100+ Websites</a><a href=\"tibia.html\" data-to=\"tibia\"><img src=\"atlas.webp\" alt=\"\">Empire Tibia</a></nav></details>\n<a class=\"email\" href=\"mailto:jason.d.roschmann@gmail.com\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-mail\"/></svg> E-Mail schreiben <svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-arrow-up-right\"/></svg></a></aside>\n<div id=\"tabs\"><a href=\"index.html\" data-to=\"top\"><b>TS</b>Profil.tsx</a><a href=\"projekte.html\" data-to=\"auswahl\"><b>{}</b>Projekte.json</a><a href=\"lebenslauf.html\" data-to=\"werdegang\"><b>M↓</b>Lebenslauf.md</a><a href=\"konsole.html\" data-to=\"chat\"><b>>_</b>Konsole</a><a href=\"fluid.html\" data-to=\"lab\" class=\"labtab\"><b>✳</b>Fluid.glsl</a><span id=\"trail\"></span></div>\n<div class=\"statusline\"><a href=\"https://github.com/JasonRoschmann/cv\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-git-branch\"/></svg> main</a><a href=\"fluid.html\" data-to=\"lab\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-orbit\"/></svg> Fluid</a><span id=\"where\">Profil</span><span>UTF-8</span><a href=\"kontakt.html\" data-to=\"kontakt\">Kontakt ↗</a></div>\n<nav class=\"dock\" aria-label=\"Schnellzugriff\"><a href=\"index.html\" data-to=\"top\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-user-round\"/></svg>Profil</a><a href=\"projekte.html\" data-to=\"auswahl\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-panels-top-left\"/></svg>Projekte</a><a href=\"konsole.html\" data-to=\"chat\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-message-square-text\"/></svg>Konsole</a><a href=\"pdfs.html\" data-to=\"unterlagen\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-download\"/></svg>PDFs</a><button data-command><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-search\"/></svg>Suche</button></nav>\n<dialog id=\"palette\" aria-label=\"Schnellzugriff\"><div><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-search\"/></svg><input type=\"search\" id=\"find\" aria-label=\"Projekte und Fähigkeiten durchsuchen\" placeholder=\"Suchen oder zu einem Bereich springen …\" autocomplete=\"off\"><button id=\"closeSearch\" aria-label=\"Suche schließen\"><svg class=\"ic\" aria-hidden=\"true\"><use href=\"#ic-x\"/></svg></button></div><div id=\"results\"></div><small>↑ ↓ auswählen　 Enter öffnen　 Esc schließen</small></dialog>\n");
(()=>{
const $=el,all=selector=>[...document.querySelectorAll(selector)];
const mobile=matchMedia('(max-width:1000px)'),body=document.body,menu=$('menuToggle'),palette=$('palette'),field=$('find');
const entries=Object.entries(titles).map(([id,title])=>{const work=works.find(x=>x.id===id);return {id,title,terms:work?work.tools+' '+work.category+' '+work.summary:''}});
function go(id){if(Object.hasOwn(pages,id))location.href=pages[id]}
const indexer=new Fuse(entries,{keys:['title','terms','id'],ignoreLocation:true,threshold:.32});
let selected=0,visibleRows=[],active='';
function setMenu(open){
 body.classList.toggle('drawer',mobile.matches&&open);
 body.classList.toggle('compact',!mobile.matches&&!open);
 $('veil').hidden=!mobile.matches||!open;
 menu.setAttribute('aria-expanded',open);
 menu.setAttribute('aria-label',open?'Menü schließen':'Menü öffnen');
 if(mobile.matches)for(const e of all('main,footer,.dock'))e.inert=open;
 else for(const e of all('main,footer,.dock'))e.inert=false;
}
setMenu(!mobile.matches);
mobile.addEventListener('change',()=>setMenu(!mobile.matches));
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true');
$('veil').onclick=()=>setMenu(false);
const filters36=document.createElement('section'),preview36=document.createElement('aside')
filters36.id='filters36';preview36.id='preview36'
$('results').before(filters36);$('results').after(preview36)
const style36=document.createElement('style')
style36.textContent=`
#palette{width:min(870px,96vw);top:6dvh;max-height:88dvh;overflow:auto}
#palette[open]{display:grid;grid-template-columns:52% 48%}
#palette>:is(div:first-child,small,section){grid-column:1/-1}
#palette #filters36{display:flex;padding:5px 12px 12px;gap:6px}
#palette #filters36 button{font:650 13px Manrope;padding:8px 11px;background:#272f39;color:white;border-radius:20px}
#palette #filters36 button[aria-pressed=true]{color:#111820;background:#e1ff52}
#palette #results{height:48dvh}
#palette #results button span{font-size:11px}
#preview36{padding:18px;border-left:1px solid #ffffff22;overflow:auto;max-height:48dvh;background:#10161c}
#preview36 img{width:100%;height:min(19dvh,185px);object-fit:contain;display:block;margin-bottom:12px}
#preview36 p{font:500 14px/1.5 Manrope;color:#cdd5de;margin:10px 0}
#palette #preview36 button{color:#dfff55;padding:10px 0}
@media(max-width:680px){#palette[open]{display:block}#preview36{display:none}#palette #results button{padding:12px 9px}}
`
document.head.append(style36)
let mode36=''
function peek36(i){
 preview36.replaceChildren()
 const row=visibleRows[i];if(!row)return
 const w=works.find(x=>x.id===row.id)
 const src={duftblick:'dk42-22.webp',akquise:'sales38.svg',knowledge:'knowledge38.svg',studio:'studio38.svg',club:'flowki44.png',werdegang:'jason-studio.webp',nk:'nk-home.webp',top:'jason-studio.webp'}[row.id]
 if(src){const img=new Image();img.alt='';img.src=src;preview36.append(img)}
 const title=document.createElement('strong'),desc=document.createElement('p'),btn=document.createElement('button')
 title.textContent=row.title;desc.textContent=w?.summary||row.terms||'';btn.textContent='Öffnen ↗';btn.onclick=()=>{palette.close();go(row.id)}
 preview36.append(title,desc,btn)
}
for(const [name,value] of [['Alle',''],['Shops','Commerce'],['KI','KI'],['Vita','Vita']]){
 const b=document.createElement('button');b.textContent=name;b.dataset.mode=value;b.onclick=()=>{mode36=value;field.value='';render();field.focus()};filters36.append(b)
}
function render(){
 const q=field.value.trim();
 visibleRows=q?indexer.search(q).map(hit=>hit.item):entries;
 for(const b of filters36.children)b.setAttribute('aria-pressed',String(b.dataset.mode===mode36))
 if(mode36)visibleRows=visibleRows.filter(({id})=>mode36==='Vita'?['werdegang','skills','kontakt','unterlagen','match'].includes(id):works.some(x=>x.id===id&&x.category===mode36))
 else if(!q){const order=['duftblick','akquise','knowledge','werdegang','pim'];const rank=x=>order.includes(x.id)?order.indexOf(x.id):99;visibleRows=[...entries].sort((a,b)=>rank(a)-rank(b))}
 peek36(0);
 selected=0;
 const results=$('results');results.replaceChildren();results.scrollTop=0;
 if(!visibleRows.length){results.textContent='Kein Treffer. Probiere Shopify, Python oder FlowKI.';return}
 visibleRows.forEach(({title,id},i)=>{
 const btn=document.createElement('button'),suffix=document.createElement('span');
 btn.textContent=title;suffix.textContent=works.find(x=>x.id===id)?.category||'↗';btn.onpointerenter=btn.onfocus=()=>{results.children[selected]?.classList.remove('active');selected=i;btn.classList.add('active');peek36(i)};btn.append(suffix);
 const thumb={duftblick:'dk42-1.webp',akquise:'sales38.svg',knowledge:'knowledge38.svg',werdegang:'jason-studio.webp',studio:'studio38.svg',club:'flowki44.png','at-video':'serum-cover.webp'}[id]
 if(thumb){const pic=new Image();pic.alt='';pic.src=thumb;pic.width=35;pic.height=35;pic.style.cssText='border-radius:7px;object-fit:cover;flex:none';btn.prepend(pic)}
 btn.onclick=()=>{palette.close();go(id)};
 if(!i)btn.className='active';results.append(btn);
 });
}
function openSearch(q=''){
 if(mobile.matches)setMenu(false);
 mode36="";field.value=q;render();palette.showModal();field.focus();
 
}
all('[data-command]').forEach(b=>b.onclick=()=>openSearch());
$('closeSearch').onclick=()=>palette.close();
palette.onclick=e=>{if(e.target===palette)palette.close()};
field.oninput=render;
field.onkeydown=e=>{
 if(!visibleRows.length)return;
 if(e.key==='Enter'){e.preventDefault();$('results').children[selected].click();return}
 if(!['ArrowDown','ArrowUp'].includes(e.key))return;
 e.preventDefault();selected=(selected+(e.key==='ArrowDown'?1:-1)+visibleRows.length)%visibleRows.length;
 all('#results button').forEach((btn,i)=>btn.classList.toggle('active',i===selected));
 peek36(selected);$('results').children[selected].scrollIntoView({block:'nearest'});
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&palette.open){e.preventDefault();palette.close();return}
 if(e.key==='Escape'&&body.classList.contains('drawer')){setMenu(false);menu.focus();return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(palette.open)palette.close();else openSearch();return}
 if(e.key==='/'&&!palette.open&&!e.composedPath().some(node=>node.matches?.('input,textarea,[contenteditable]'))){e.preventDefault();$('quickInput')?$('quickInput').focus():openSearch()}
});

const group=works.some(c=>c.id===current)&&current!=='lab'?'auswahl':['skills','match'].includes(current)?'chat':current==='unterlagen'?'werdegang':current;
for(const a of all('[data-to]')){
 let target=a.closest('#tabs')?group:a.closest('.dock')?(current==='unterlagen'?'unterlagen':group):current;
 if(a.dataset.to===target)a.setAttribute('aria-current','page');
}
$('trail').textContent='~/ '+titles[current];$('where').textContent=titles[current];
function clock(){document.querySelector('time').textContent=new Date().toLocaleTimeString('de-DE',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit'})}
clock();setInterval(clock,30000);
const aliases={hilfe:'chat',fragen:'chat',projekte:'auswahl',portfolio:'auswahl',skills:'skills',job:'match',match:'match',pdf:'unterlagen',cv:'werdegang',fluid:'lab',kontakt:'kontakt',tibia:'tibia',wissen:'knowledge'};
function question(q){try{sessionStorage.setItem('jros.query',q);go('chat')}catch{openSearch(q)}}
document.addEventListener('DOMContentLoaded',()=>{
if($('quick'))$('quick').onsubmit=e=>{
 e.preventDefault();const q=$('quickInput').value.trim();
 if(!q||q==='/hilfe')return openSearch();
 if(q[0]!=='/')return question(q);
 const cmd=q.slice(1).toLowerCase();if(Object.hasOwn(aliases,cmd))go(aliases[cmd]);else if(Object.hasOwn(pages,cmd))go(cmd);else openSearch(cmd);
};
all('[data-tech]').forEach(btn=>btn.onclick=()=>question(btn.dataset.tech));
});
function progress(){el('progress').style.scale=(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+' 1'}
addEventListener('scroll',progress,{passive:true});progress();
function updateMotion(){
 body.classList.toggle('paused',paused);
 $('pause').textContent=paused?'▶ Motion':'Ⅱ Motion';
 $('pause').setAttribute('aria-label',paused?'Animationen einschalten':'Animationen pausieren');
 window.dispatchEvent(new CustomEvent('jr-motion',{detail:!paused}));
}
$('pause').onclick=()=>{paused=!paused;try{sessionStorage.setItem('jros.motion',paused?'off':'on')}catch{}updateMotion()};
motion.addEventListener('change',()=>{paused=!motion.matches;updateMotion()});
window.addEventListener('pageshow',()=>{try{let pref=sessionStorage.getItem('jros.motion');if(pref)paused=pref==='off'}catch{}updateMotion()});
document.addEventListener('DOMContentLoaded',()=>{
 updateMotion();
 const videos=all('main video');
 const first=document.querySelector('#cover35 #scene video')
 let introReady=!first;
 if(first)setTimeout(()=>{introReady=true;sync(first)},550);
 const sync=v=>{
 if((v!==first||introReady)&&!paused&&v._seen&&!document.hidden&&!navigator.connection?.saveData)v.play().catch(()=>{});else v.pause();
 };
 const obs=new IntersectionObserver(events=>events.forEach(e=>{e.target._seen=e.isIntersecting&&(e.target!==first||e.intersectionRatio>=(matchMedia("(max-width:760px)").matches ? .72 : .38));sync(e.target)}),{threshold:[.08,.38,.72]});
 videos.forEach(v=>obs.observe(v));window.addEventListener('jr-motion',()=>videos.forEach(sync));document.addEventListener('visibilitychange',()=>videos.forEach(sync));
 if(!paused)anime({targets:'main > .pagehead,main > section',opacity:[.3,1],translateY:[14,0],duration:260,easing:'easeOutCubic'});
});
})();
;document.addEventListener('DOMContentLoaded',()=>{if(document.querySelector('.nextCase')){const js=document.createElement('script');js.src='cases20.js';document.body.append(js)}});
(()=>{
const css=document.createElement('style');css.textContent=`
main{background:radial-gradient(ellipse 75% 460px at 85% 0,rgba(74,157,153,.11),transparent)}
main :is(a,button,summary):focus-visible{outline:3px solid #dfff53;outline-offset:3px}
main .feature,main .choices button{box-shadow:0 12px 30px #0003}
main .choices button[aria-pressed=true]{outline:2px solid #e1ff52;outline-offset:2px}
main .revenue11{background:linear-gradient(115deg,#18251d,#101617);border:1px solid #a7cf5555;border-radius:12px;padding:14px 18px}
main .revenue11 strong{color:#e1ff52}
main .revenue11 .range20{display:grid;grid-template-columns:47px 1fr auto;align-items:center;gap:8px;font:600 12px/1.6 Manrope,sans-serif;color:#eee;margin-top:3px;font-variant-numeric:tabular-nums}
.range20 b{height:8px;border-radius:2px;background:linear-gradient(to right,#627077 20%,#cbd5da 20% 25%,#ffffff0d 25%);transform-origin:left}
.range20:last-child b{background:linear-gradient(to right,#546d37 50%,#e1ff52 50%)}
.range20 u{text-decoration:none;min-width:106px;text-align:right}
.route20{margin:3% 4.5%;padding:clamp(16px,3vw,40px);background:#101617;border:1px solid #385051;border-radius:16px;clear:both;color:#f6f5ea}
.route20 header{height:auto;position:static;padding:0;display:grid;grid-template-columns:1fr 30%;gap:16px;background:none;border:0}
.route20 h3{font:800 clamp(22px,2.4vw,38px)/1.13 Manrope,sans-serif;letter-spacing:-.04em;margin:8px 0}
.route20 small{font:600 12px/1.5 monospace;color:#91e4cd;letter-spacing:.05em}
.route20 .signal{min-height:84px;background:var(--diagram) center/contain no-repeat;image-rendering:pixelated}
.route20 .steps20{display:flex;flex-wrap:wrap;gap:7px;margin:18px 0}
.route20 button{cursor:pointer;background:#202b2c;color:#fff;border:1px solid #506060;border-radius:6px;padding:10px 14px;font:650 14px Manrope,sans-serif}
.route20 button[aria-pressed=true]{color:#111;background:#e1ff52}
.route20 .answer20{display:grid;grid-template-columns:1fr 1fr;gap:20px;border-top:1px solid #354442;padding-top:20px}
.route20 .answer20 p{font:500 16px/1.55 Manrope,sans-serif;color:#e0e9e9;margin:6px 0 12px;max-width:56ch}
.route20 a{color:#e1ff52;font-weight:700;display:inline-block;padding:8px 0}
#werdegang article{border-inline-start:2px solid #52652e;padding-left:22px;position:relative}
#werdegang article:before{content:'';position:absolute;left:-6px;top:50%;width:10px;height:10px;background:#dfff53;border-radius:50%;box-shadow:0 0 16px #dbff5680}
@keyframes rise20{from{transform:translateY(7px);opacity:.4}}
@keyframes draw20{from{transform:scaleX(0)}}
@media(prefers-reduced-motion:no-preference){
body:not(.paused) .route20 .signal{background-image:var(--moving)}
body:not(.paused) .range20 b{animation:draw20 .85s ease-out}
body:not(.paused) .answer20>div{animation:rise20 .3s ease-out}
}
@media(max-width:680px){.route20 .answer20{grid-template-columns:1fr;gap:6px}.route20 header{grid-template-columns:1fr}.route20 .signal{height:82px;background-position:left}.route20 button{flex:auto}.route20{margin:22px 4%}}
`;document.head.append(css)
function init(){
const q=s=>document.querySelector(s),rev=q('.revenue11 em')
if(rev)rev.outerHTML='<span class="range20">Vorher<b></b><u>4.000–5.000 €</u></span><span class="range20">Danach<b></b><u>10.000–20.000 €</u></span>'
const cv=q('#werdegang .pathStrip'), home=q('.portal'),archive=q('.filters [data-filter="Commerce"]')?.closest('.pagehead')
if(home||cv||!archive)return
const root=document.createElement('div')
root.className='route20'
root.innerHTML='<header><div><small>'+ (cv?'VOM AUSSENDIENST ZUR ENTWICKLUNG':'ARBEITSPROBEN / JASON ROSCHMANN')+'</small><h3>'+(cv?'Was ich aus dem Vertrieb mitbringe':'Wie löse ich eine Kundenfrage?')+'</h3></div><div class="signal" aria-hidden="true"></div></header><div class="steps20" role="group" aria-label="Beispiel wählen"></div><div class="answer20" aria-live="polite"></div>'
const examples=[
['Shopify','„Welcher Duft passt zu mir?“','Im Verkauf frage ich zuerst nach Ausschlusskriterien. Wer ein alkoholfreies Parfum sucht, braucht diese Information vor der Beschreibung der Duftnoten.','128 Ratgeber, 60 Düfte','Bei Duftkumpels verknüpfte ich Beratung und Produkte über Shopify-Metafelder. So führt der Ratgeber direkt zur passenden Auswahl. Beim Wechsel auf den Laptop bleibt die Auswahl erhalten.','Kaufberatung ausprobieren','duftkumpels'],
['KI im Vertrieb','„Was wissen wir über den Betrieb?“','Im B2B-Vertrieb prüfte ich zuerst die bestehenden Verträge. Heute trenne ich genauso sorgfältig belegte Angaben von Vermutungen, bevor ich ein Gespräch vorbereite.','Beispiel aus dem Handwerk','Ein Betrieb nennt Badsanierung als Leistung. Die KI kann daraus einen Website-Entwurf formulieren. Ob er einen Notdienst anbietet, bleibt eine Rückfrage. Genau diese Grenze prüfe ich vor der Übergabe.','Drei Branchen testen','akquise'],
['Webentwicklung','„Wie bekomme ich mehr passende Anfragen?“','Bei über 100 Kundenwebsites außerhalb von Shopify reichte meine Arbeit vom Briefing bis zur Übergabe. Eine meiner ersten Fragen ist, was der Betrieb für ein Angebot wissen muss.','Beispiel für ein Anfrageformular','Für eine Renovierung helfen Ort, Fläche und Wunschtermin. Ein Pflichtfeld für das genaue Budget kann dagegen Interessenten ausschließen, die gerade erst Preise vergleichen. Als Erfolg würde ich den Anteil verwertbarer Anfragen messen.','Website-Projekte ansehen','websites']
]
const nav=root.querySelector('.steps20'),out=root.querySelector('.answer20')
examples.forEach(([label,a,b,c,d,e,f],i)=>{
const btn=document.createElement('button');btn.type='button';btn.textContent=label;nav.append(btn)
btn.onclick=()=>{
const signal=root.querySelector('.signal')
signal.style.setProperty('--diagram','url(journey'+i+'-22.png)')
signal.style.setProperty('--moving','url(journey'+i+'-22.gif)')
signal.setAttribute('role','img')
signal.removeAttribute('aria-hidden')
signal.setAttribute('aria-label',['Produktauswahl, Duft und Warenkorb','Betriebsdaten, KI und Entwurf','Anfrage, Bauvorhaben und Formular'][i])
for(const t of nav.children)t.setAttribute('aria-pressed',String(t===btn))
out.innerHTML='<div><small>'+a+'</small><p>'+b+'</p></div><div><small>'+c+'</small><p>'+d+'</p><a href="'+f+'.html">'+e+' ↗</a></div>'}
})
nav.firstChild.click()
if(archive)(q(".archive")||archive).after(root);else (cv?.closest("section")?.querySelector("article:last-of-type")||cv||q('.proof23')||q('.impact')||home).after(root)
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()
})();
;document.addEventListener('DOMContentLoaded',()=>{
const paths={"duftblick":"Suchanfrage|Duftberatung|Checkout","akquise":"Angebot prüfen|Seite skizzieren|Anschreiben entwerfen","knowledge":"Recherche|Angebotsplanung|Kreativbriefing","at-video":"Wirkstoffe|Liquid-Layout|Vormerkung","seo":"Quellen verbinden|Markup prüfen|Bericht je Shop","pim":"Vorschlag erstellen|Änderungen vergleichen|Freigabe prüfen","studio":"Rohmaterial|Clips schneiden|Varianten prüfen","joker":"Suchbegriff|MCP-Abfrage|Artikel prüfen","club":"Idee|Prototyp|Feedback","nk":"Briefing|Umsetzung|Übergabe","agenturportal":"Briefing|Modellvergleich|Freigabe","export":"Admin API lesen|Inhalte exportieren|Lokal auswerten","mcp":"Einrichtung|Erster Aufruf|Fehlersuche","hermes":"Projekt wählen|Aufgaben gruppieren|Zeitraum prüfen","hermes-studio":"Problem eingrenzen|Ansicht anpassen|Regression prüfen","matching":"Referenz bilden|Urteile vergleichen|Änderung prüfen","video":"Sprechtext|B-Roll|Schnitt","veo":"Figur definieren|Szene variieren|Fassungen vergleichen","licht":"Thema wählen|Text verdichten|Folge planen","angeln":"Angebot wählen|Format anpassen|Reel planen","minjae":"Profil|Kurzvideo|Linkprüfung","agentur":"Filmischer Einstieg|Kristall bewegen|Anfrage öffnen","veil":"Streamansicht|Hinweis|Vorschau","labor":"Historie|Regel anwenden|Referenz vergleichen","tibia":"Spawn-Daten|Lua-Regeln|Spieltest","idle":"Build|Gerätetest|Prüfstand","lab":"Eingabe|Simulation|Bildausgabe","aurora":"Farbe|Bewegung|Lichtverlauf","jasonos":"Projekte erfassen|Seiten bauen|Navigation testen"}
const css=document.createElement('style')
css.textContent=`
.seal21{display:block;width:48px;height:37px;background:center/contain no-repeat url(crest19.png);image-rendering:pixelated;position:absolute;right:10px;bottom:10px;z-index:2;border-radius:5px;background-color:#180f0b;box-shadow:0 0 0 1px #bc8e52;pointer-events:none}

nav a[data-to=tibia] img{image-rendering:pixelated;object-fit:contain}
main .tile{container-type:inline-size}main .tile .flow21{display:flex;align-items:stretch;gap:4px;margin:12px 0 4px;list-style:none;padding:0;line-height:1.35}
.flow21 li{border-top:2px solid #395454;padding:9px 3px 4px;flex:1;min-width:0;font:600 12px/1.4 Manrope,sans-serif;color:#d0dfdc;hyphens:auto;overflow-wrap:anywhere;position:relative}
.flow21 li:before{display:block;content:attr(data-n);font:11px monospace;color:#8bcdc3;margin-bottom:4px}
.flow21 li:after{content:'';position:absolute;top:-2px;left:0;height:2px;width:100%;background:#deff55;transform:scaleX(0);transform-origin:left}
@container(max-width:295px){main .tile .flow21{display:grid;grid-template-columns:1fr;gap:0}.flow21 li{display:flex;gap:10px;padding-block:6px}.flow21 li:before{margin:0}}
@keyframes stage21{0%{transform:scaleX(0)}22%,76%{transform:scaleX(1)}100%{transform:scaleX(0)}}
@media(prefers-reduced-motion:no-preference){body:not(.paused) .seal21{background-image:url(crest19.gif)}body:not(.paused) .tile:is(:hover,:focus-visible) .flow21 li:after{animation:stage21 2.4s var(--lag) infinite}}
`
document.head.append(css)
for(const card of document.querySelectorAll('.tile[data-kind]')){
const path=paths[card.dataset.kind]
if(!path)continue
let ol=document.createElement('ol');ol.className='flow21';ol.setAttribute('aria-label','Ablauf')
path.split('|').forEach((label,i)=>{const li=document.createElement('li');li.textContent=label;li.dataset.n='0'+(i+1);li.style.setProperty('--lag',i*.36+'s');ol.append(li)})
card.append(ol)
}
for(const host of document.querySelectorAll('.tile[data-kind=tibia]>div,.reels10 a[href="tibia.html"]')){
host.style.position='relative';host.insertAdjacentHTML('beforeend','<i class="seal21" aria-hidden="true"></i>')
}
const icon=document.querySelector('nav a[data-to=tibia] img')
if(icon){const motion=()=>icon.src=document.body.classList.contains('paused')||matchMedia('(prefers-reduced-motion: reduce)').matches?'crest19.png':'crest19.gif';motion();window.addEventListener('jr-motion',motion)}
});
;document.addEventListener('DOMContentLoaded',()=>{
const panel=document.querySelector('#explorer'),dock=document.querySelector('.dock')
if(!panel||!dock)return
const css=document.createElement('style');css.textContent=`
#explorer{background:linear-gradient(165deg,#19242a 0,#11151c 220px,#101319);overscroll-behavior:contain}
#explorer .identity{border-bottom:1px solid #ffffff16;padding-bottom:15px}
#explorer nav a{position:relative;min-height:37px;transition:background .18s,color .18s}
#explorer nav a[aria-current]{background:linear-gradient(100deg,#dfff5226,#dfff5205);border-radius:3px 9px 9px 3px}
#explorer nav a[aria-current]:after{content:'';margin-left:auto;width:6px;height:6px;border-radius:50%;background:#dfff52;box-shadow:0 0 9px #dfff52aa}
#explorer nav a:hover{color:white;background:#ffffff10}
#explorer summary{letter-spacing:.11em}
#explorer .launch24{margin:8px 8px 12px;display:grid;grid-template-columns:1fr 1fr;gap:6px}
#explorer .launch24 a{background:#121820;position:relative;overflow:hidden;border-radius:9px;border:1px solid #ffffff24;display:flex;align-items:end;isolation:isolate;padding:8px;color:white;font:700 12px Manrope,sans-serif;min-height:68px}
.launch24 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.launch24 a:before{content:'';position:absolute;inset:0;background:linear-gradient(transparent 8%,#050910ed 98%);z-index:-1}
#explorer .launch24 a:hover{border-color:#dfff52}
#explorer :focus-visible,.dock :focus-visible{outline:2px solid #dfff52;outline-offset:-2px}
@keyframes enter24{from{transform:translateX(-10px);opacity:.2}}
@media(max-width:1000px){
body .dock{background:#121820f7;box-shadow:0 -8px 30px #0005;border-top:1px solid #39444b;padding-inline:4px}
body .dock a,body .dock button{border-radius:14px;min-height:48px;justify-content:center;position:relative}
body .dock [aria-current]{background:#dfff5214;color:#e1ff52}
body .dock [aria-current]:before{content:'';position:absolute;top:0;width:22px;height:2px;background:#dfff52}
body .dock button{background:#dfff52;color:#121820;max-width:62px;font-weight:700}
body #explorer nav a{min-height:44px}
body #explorer .launch24 a{min-height:88px;font-size:14px}
}
@media(prefers-reduced-motion:no-preference){
body:not(.paused) #explorer nav a :is(img,svg),body:not(.paused) .launch24 img{transition:transform .28s ease}
body:not(.paused) #explorer nav a:hover :is(img,svg){transform:translateX(2px) scale(1.13)}
body:not(.paused) .launch24 a:hover img{transform:scale(1.1)}
body.drawer:not(.paused) #explorer nav a{animation:enter24 .24s both;animation-delay:var(--delay24)}
}`;document.head.append(css)
panel.querySelector('.identity')?.insertAdjacentHTML('afterend','<div class="launch24"><div class="web43"><a href="https://duftkumpels.shop/" target="_blank" rel="noopener noreferrer" aria-label="Duftkumpels-Shop im neuen Tab öffnen"><small>duftkumpels.shop　↗</small><img alt="Duftkumpels · Startseite" src="home44.jpg" data-motion="shop-live44.gif"></a><a href="duftkumpels.html"><span>Shopify</span>Shop-Umbau ↗</a></div><a href="akquise.html"><img alt="" src="sales38.svg" data-motion="sales-live38.svg"><span>KI-Vertrieb <small>Demo testen ↗</small></span></a></div>')
panel.querySelectorAll('nav a').forEach((a,i)=>a.style.setProperty('--delay24',Math.min(i,8)*24+'ms'))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
for(const img of panel.querySelectorAll('.launch24 img[data-motion]')){
 const poster=img.getAttribute('src');let visible=false
 const update=()=>{const src=visible&&!document.hidden&&!document.body.classList.contains('paused')&&!reduced.matches&&!navigator.connection?.saveData?img.dataset.motion:poster;if(img.getAttribute('src')!==src)img.src=src}
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(img)
 window.addEventListener('jr-motion',update);document.addEventListener('visibilitychange',update);reduced.addEventListener('change',update)
}
})
;document.addEventListener('DOMContentLoaded',()=>{
const panel=document.querySelector('#explorer .launch24')
const community44=document.querySelector('#explorer a[href="https://discord.gg/zbnPpsf7cc"]')
if(panel&&community44){
 community44.classList.add('community44')
 community44.innerHTML='<img src="flowki44.png" alt=""><span>FlowKI Club<small>Discord ↗</small></span>'
 panel.append(community44)
}
const headings=[...document.querySelectorAll('#duftblick .story40 h3,#duftblick .design41 h3,#duftblick #growth,main h2,main .reels10 h3,main .route20 h3,main .pathStrip')].filter(el=>!el.closest('[hidden],dialog,.profile25')&&el.textContent.trim())
if(panel&&headings.length){
const list=document.createElement('details');list.className='chapters25'
list.innerHTML='<summary>Auf dieser Seite <span>＋</span></summary>'
headings.forEach((el,i)=>{
if(!el.id)el.id='chapter25-'+i
const a=document.createElement('a');a.textContent=el.textContent.trim();a.href='#'+encodeURIComponent(el.id)
a.onclick=e=>{e.preventDefault();if(document.body.classList.contains('drawer'))document.getElementById('menuToggle').click()
el.style.scrollMarginTop='112px';el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});history.replaceState(null,'',a.hash)}
list.append(a)})
panel.after(list)
const style=document.createElement('style');style.textContent='#explorer .chapters25{background:#1b222a;border:1px solid #ffffff20;border-radius:10px;margin:6px 8px 12px}#explorer .chapters25 summary{display:flex;justify-content:space-between;align-items:center;font:700 12px Manrope,sans-serif;letter-spacing:0;text-transform:none;color:#bceee1;padding:12px;cursor:pointer}#explorer .chapters25[open] span{transform:rotate(45deg)}#explorer .chapters25 a{display:block;font:500 13px/1.45 Manrope,sans-serif;padding:11px;color:#eff4ed;border-top:1px solid #fff1;overflow-wrap:anywhere}#explorer .chapters25 a:hover{color:#deff55;background:#fff1}'
document.head.append(style)
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
for(const img of document.querySelectorAll('[data-anim25]')){
const poster=img.getAttribute('src');let visible=false
const update=()=>{const src=visible&&!document.hidden&&!document.body.classList.contains('paused')&&!reduced.matches&&!navigator.connection?.saveData?img.dataset.anim25:poster;if(img.getAttribute('src')!==src)img.src=src}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(img)
window.addEventListener('jr-motion',update);document.addEventListener('visibilitychange',update);reduced.addEventListener('change',update)
}
})
;document.addEventListener('DOMContentLoaded',()=>{
if(document.querySelector('.portal'))document.querySelectorAll('#explorer a[data-to="tibia"]').forEach(a=>a.remove())
const dock=document.querySelector('.dock')
if(!dock)return
const chat=dock.querySelector('[data-to=chat]')
if(chat){chat.href='lebenslauf.html';chat.dataset.to='werdegang';chat.innerHTML='<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 3h10l4 4v14H5Z M9 9h4M9 13h7M9 17h5"/></svg>Vita';chat.removeAttribute('aria-current');if(document.body.dataset.page==='werdegang')chat.setAttribute('aria-current','page')}
const style=document.createElement('style');style.textContent='@media(max-width:1000px){body .dock{border-radius:18px 18px 0 0;border:1px solid #ffffff24;background:linear-gradient(160deg,#1d2730f7,#0f141afc);backdrop-filter:blur(15px)}body .dock [aria-current]{background:linear-gradient(#e1ff5224,transparent)}body .dock button{border-radius:16px;box-shadow:0 0 20px #deff5524}}@media(prefers-reduced-motion:no-preference){body:not(.paused) .dock :is(a,button):active .ic{transform:translateY(-3px) scale(1.13)}body:not(.paused) .dock .ic{transition:transform .18s ease}}'
document.head.append(style)
})
;document.addEventListener('DOMContentLoaded',()=>{
const slug=location.pathname.split('/').pop().split('.')[0].toLowerCase()
const load33=name=>{const s=document.createElement('script');s.src=name+'.js?v=44';document.body.append(s)}
load33('shell33')
if(['akquise','knowledge-factory','jokersystems'].includes(slug))load33('ai33')
if(['duftkumpels','atopicv','seo','pim'].includes(slug))load33('shop33')
})
;(()=>{if(!document.querySelector('link[href^="edition40.css"]')){const sheet=document.createElement('link');sheet.href='edition40.css?v=44';sheet.rel='stylesheet';document.head.append(sheet)}})()
