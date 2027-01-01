# Fancy-Shit-Dinner – Projektleitfaden

Stand: 12.12.2026. Repository: archimedes314159/fancy-shit-dinner, Branch main.

## Arbeitsweise
Bei jeder neuen Unterhaltung zur Kochhomepage zuerst diese Datei lesen. Den aktuellen Code als maßgebliche Quelle prüfen; nur relevante Ausschnitte abrufen, soweit möglich. Änderungen gezielt vornehmen, bestehende Rezepte, Bilder und Funktionen erhalten. Vor einem Update den aktuellen Blob-SHA prüfen. Wesentliche Design- und Strukturentscheidungen sowie offene Aufgaben hier knapp nachführen. Keine privaten Daten oder Zugangsdaten in diesem öffentlichen Repository dokumentieren.

## Aufbau
Statische Homepage: index.html für Struktur und Einkaufslisten, style.css für Design, script.js für Navigation und Rezeptladen. Die sechs bestehenden Rezepte sind unverändert in einzelnen HTML-Dateien unter rezepte/ ausgelagert. Alte Rezepte werden optional über rezepte/alt/manifest.json geladen; Bilder unter bilder/alt/. Hash-Navigation zu Rezeptkategorien und Einkaufslisten; die Startseite wird durch das Skript fancy-home-list aus den tatsächlichen Kategorien (main>section[id^="k"]) erzeugt. Die alten Kacheln wurden aus dem HTML entfernt. Rezepte stehen in details.recipe mit Zutaten und Zubereitung. Einkaufslisten enthalten Mengen und Erfahrungswerte. style.css enthält mehrere aufeinanderfolgende Design-Overrides; bei Änderungen die Kaskade beachten.

## Design
- Name exakt Fancy-Shit-Dinner, mit Bindestrichen.
- Nunito als allgemeine Schrift, lokal aus fonts/ eingebunden (variable TTF-Dateien normal und kursiv, OFL.txt); keine externe Google-Fonts-Verbindung.
- Titelbild titelbild.webp mit klassischem Gericht; verspielter Kontrast durch leicht gedrehte Überschrift mit violettem Schatten (CSS playful-hero).
- Freche violette Chefziege mit herausgestreckter Zunge, breiter Kochmütze ohne Hörner und reduzierter floraler Ornamentik: logo-chef.webp als Logo in Navigation, Titelbild und PDF, favicon-chef.png als Favicon.
- Keine zusätzlichen Titelbildtexte und keine Einleitung „Was möchtest du kochen?“.
- Ruhige weiße Startseite, Kategorieüberschriften erhalten; links Kategoriebild, rechts Rezeptlinks, mobil untereinander. Dezente wechselnde Akzentfarben.
- Kategorien: Pasten & Soßen, Suppen, Teige, Salate & Beilagen, Pasta, Spätzle & Sugo, Vegetarisch oder Fleisch als Nebendarsteller, Indisch & Ostasiatisch, Hauptspeisen, Nachspeisen. Einkaufslisten separat.

## Inhalte und Fortsetzung
Vorhandene Rezepte und Erfahrungswerte nicht ohne Auftrag umschreiben. Testrezepte ausdrücklich als solche kennzeichnen; unbestätigte Mengen nicht als erprobt darstellen. Neue Rezepte in passende bestehende Kategorie einfügen. Fehlende Fotos und Rezepte bei Bedarf ergänzen. Aktueller Code enthält die violette Chefziege und abgestimmte Akzentfarben.

Bei Chatwechsel genügt als Einstieg die Nennung der Kochhomepage oder Fancy-Shit-Dinner. Diese Datei dient als kompakte Übergabe, nicht als Ersatz für den aktuellen Code.

## Migration der alten Google-Sites-Homepage
24 veröffentlichte Rezeptseiten wurden aus dem Takeout-Export als separate HTML-Dateien vorbereitet, inklusive 26 optimierter Rezeptbilder. Der Importordner ist hochgeladen; der Loader ist integriert. Die Originalrezepte nicht inhaltlich ändern, bis der Nutzer dies ausdrücklich einzeln beauftragt. Die Seite Pasten enthält mehrere Rezepte und bleibt zunächst zusammen. Chicken Makhani Original und Großmengenvariante bleiben getrennt. Browserprüfung nach Upload erforderlich.

## Navigation
Fixierte Navigationsleiste mit Ziege und dynamischen Rezept-Dropdowns aus den geladenen Kategorien. Transparent am Seitenanfang, anthrazit beim Scrollen und auf Detailseiten. Unter 1451 px kompaktes Menü; Browserprüfung steht aus.

## Datenschutz und Sichtbarkeit
Die Homepage soll öffentlich per Direktlink erreichbar sein, aber nicht in Suchmaschinen erscheinen. index.html enthält robots noindex, nofollow, noarchive. Crawling nicht per robots.txt sperren, damit Suchmaschinen noindex lesen können. Kein Zugriffsschutz. Impressum und Datenschutzerklärung als separate HTML-Seiten mit noindex und Footerlinks eingebunden. Freigegebene Kontaktadresse im Impressum. Keine Cookies oder Tracking im geprüften Website-Code; bei neuen Funktionen Datenschutz prüfen. Live-Browserprüfung und rechtliche Detailprüfung des Hostingverhältnisses stehen aus.

## Rezeptverweise
Wenn ein Rezept auf eine andere vorhandene Rezeptur verweist, diese direkt mit einem stabilen Rezeptanker verlinken. Keine Zutaten oder Alternativen allein zum Zweck der Verlinkung hinzufügen.


## Rezept-PDFs (01.01.2027)
- Separates Drucklayout in recipe-print.css und recipe-print.js, bestehende HTML-Rezepte bleiben unverändert. Rezepttitel in Fleur De Leah (lokale SIL-OFL-Schrift); übriger Text in Nunito. Rezepttitel und feine florale Vektorornamente im Logo-Violett #66145c, kompaktes Foto und violette Chefziege.
- A4-Hochformat: automatische Auswahl einer passenden Schriftgröße, Zeilenabstände und bis zu drei Zutatenspalten; bei sehr langen Rezepten lesbarer mehrseitiger Druck ohne gekürzte Zutaten und Zubereitungsschritte. Paneer Badam Pasanda wurde vom Nutzer erfolgreich als einseitige A4-PDF gedruckt.

- PDF-Druck ohne Entwicklungsnotizen, Versuchsauswertungen, Tipps und sonstige Anmerkungen; auf der Homepage weiterhin sichtbar. Zusatztexte in HTML mit `data-print="omit"` markieren, graue `.note`-Blöcke und ausdrücklich betitelte Anmerkungsabschnitte werden ebenfalls ausgefiltert. Wesentliche Rezeptdaten aus solchen Notizen können mit `data-print-summary` im PDF-Kopf erhalten bleiben.
