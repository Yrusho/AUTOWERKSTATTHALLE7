# Autowerkstatt Halle 7

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Yes-ff5a1f?style=for-the-badge)
![No dependencies](https://img.shields.io/badge/Dependencies-none-0b0d0f?style=for-the-badge)

> **Kompetente Reparatur, Wartung und Service – schnell, zuverlässig und zu fairen Preisen.**

Offizielle Website für **Autowerkstatt Halle 7** – eine Kfz- und Karosserie-Werkstatt in Vohenstrauß. Das Projekt ist als rein statische Website ohne Framework, Build-Schritt oder Abhängigkeiten aufgebaut. Es genügt, `index.html` zu öffnen, und die Website funktioniert.

---

## Inhalt

- [Über das Projekt](#über-das-projekt)
- [Was die Website enthält](#was-die-website-enthält)
- [Projektstruktur](#projektstruktur)
- [Verwendete Technologien](#verwendete-technologien)
- [Design und visueller Stil](#design-und-visueller-stil)
- [Projekt starten](#projekt-starten)
- [Seiten und Navigation](#seiten-und-navigation)
- [Kontaktdaten](#kontaktdaten)
- [Responsivität und Barrierefreiheit](#responsivität-und-barrierefreiheit)
- [SEO und Performance](#seo-und-performance)
- [Entwicklung und Konventionen](#entwicklung-und-konventionen)
- [Roadmap](#roadmap)
- [Dokumentation](#dokumentation)
- [Deployment](#deployment)
- [Mitwirken](#mitwirken)
- [Autor und Lizenz](#autor-und-lizenz)

---

## Über das Projekt

Autowerkstatt Halle 7 ist eine kleine familiengeführte Autowerkstatt mit Fokus auf persönliche Betreuung, ehrliche Arbeit und faire Preise. Dieses Repository enthält die Website, die potenziellen Kunden die angebotenen Leistungen schnell und verständlich vorstellen, die Werkstatt und ihren Inhaber präsentieren und einen einfachen Weg bieten soll, Kontakt aufzunehmen oder einen Termin zu vereinbaren.

Die Website ist bewusst als **einfache statische Seite** umgesetzt. Sie enthält kein CMS, keine Datenbank und keine Serverlogik. Dadurch lässt sie sich praktisch überall hosten – vom klassischen Webhosting über GitHub Pages bis hin zu Netlify oder Vercel – ohne dass etwas zusätzlich installiert werden muss.

Hauptziele des Projekts:

- einen klaren Überblick über die Leistungen der Autowerkstatt bieten,
- Vertrauen durch die Bereiche „Warum wir?“ und „Über uns“ aufbauen,
- Telefonnummer und E-Mail an einer sichtbaren Stelle zugänglich machen,
- modern, dunkel und technisch wirken, gleichzeitig aber angenehm und vertrauenswürdig,
- eine problemlose Darstellung auf Computer, Tablet und Smartphone gewährleisten.

Die gesamte Kommunikation auf der Website erfolgt auf **Deutsch**, da die Zielgruppe Kunden in Deutschland ist, konkret im Raum Vohenstrauß und Umgebung. Code, Kommentare und dieses README sind auf Tschechisch verfasst.

---

## Was die Website enthält

### Hauptseite

Die Hauptseite (`index.html`) ist als einseitige Präsentation mit aufeinander aufbauenden Abschnitten konzipiert:

1. **Header und Navigation** – Logo, Links zu Start, Leistungen, Über uns, Galerie und Kontakte.
2. **Hero-Bereich** – Hauptüberschrift, Untertitel und auffälliger Button zur Terminvereinbarung oder zum Anrufen.
3. **Unsere Leistungen** – Übersicht der wichtigsten Leistungen in einem übersichtlichen Raster:
   - Kundendienst – regelmäßiger Service nach Herstellerempfehlung,
   - Karosserie & Unfallinstandsetzung – Karosserie- und Unfallreparaturen,
   - Reifendienst – Reifenwechsel und saisonaler Reifenwechsel,
   - Klimaservice – Wartung und Befüllung der Klimaanlage.
4. **Warum wir?** – persönliche, kompetente und zuverlässige Betreuung, Beratung direkt am Fahrzeug.
5. **Warum Autowerkstatt Halle 7?** – ausführlichere Argumentation:
   - persönlicher Kontakt und direkte Kommunikation mit dem Meister,
   - fachliche Qualifikation (Kfz- und Karosserie-Meister, staatlich geprüfter Techniker),
   - sorgfältige Arbeit und fachgerechte Reparaturen,
   - faire Preise und transparente Absprachen,
   - breites Leistungsangebot von der Diagnose bis zur Unfallreparatur,
   - individuelle Lösungen für das jeweilige Fahrzeug.
6. **Über uns** – kurze Vorstellung der Werkstatt und ihrer Leitung.
7. **Öffnungszeiten / Termine** – Termine nach Vereinbarung.
8. **Footer** – Telefon, E-Mail, Copyright und Links zu Impressum, Datenschutz und Kontakt.

### Eigenständige Unterseiten

Das Projekt enthält inzwischen auch vorbereitete Ordner für die einzelnen Unterseiten. Jede davon hat eine eigene `index.html`, eine eigene `style.css` und einen Ordner `img` für Bilder:

```text
leistungen/    – Leistungsseite
uberUns/       – Seite über die Werkstatt
galerie/       – Fotogalerie
kontakte/      – Kontaktseite
datenschutz/   – Datenschutzerklärung
impressum/     – rechtliche Angaben (Impressum)
```

Diese Seiten sind vorerst als Grundlage mit Header, Navigation, Inhalt und Footer vorbereitet. Ihr Inhalt kann schrittweise ergänzt werden.

---

## Projektstruktur

```text
AUTOWERKSTATTHALLE7/
│
├── index.html              # Hauptseite der Website
├── style.css               # globale Styles der Hauptseite
├── script.js               # Platz für zukünftiges JavaScript
├── error404.html           # eigene Seite für Fehler 404
├── server.html             # Hilfsseite mit Vorschlägen
├── README.md               # dieses Dokument
│
├── img/                    # Bilder der Hauptseite
│   ├── banner.jpeg
│   ├── klima.jpeg
│   ├── kundendienst.jpeg
│   ├── reifen.jpeg
│   ├── unfall.jpeg
│   ├── rovenaciRam.jpg
│   ├── black/              # Logo und Banner in dunkler Variante
│   └── white/              # Logo in weißer Variante
│
├── leistungen/
│   ├── index.html
│   ├── style.css
│   └── img/
│
├── uberUns/
│   ├── index.html
│   ├── style.css
│   └── img/
│
├── galerie/
│   ├── index.html
│   ├── style.css
│   └── img/
│
├── kontakte/
│   ├── index.html
│   ├── style.css
│   └── img/
│
├── datenschutz/
│   ├── index.html
│   ├── style.css
│   └── img/
│
├── impressum/
│   ├── index.html
│   ├── style.css
│   └── img/
│
├── predloha/               # Vorlage für die Erstellung weiterer Seiten
│   ├── predloha.html
│   ├── style.css
│   └── img/
│
├── navrhy/                 # alternative visuelle Entwürfe (var1–var13)
│   ├── var1/
│   ├── var2/
│   └── ...
│
└── documentation/          # Unterlagen, Broschüren, Übersetzungen und Notizen
```

### Wichtige Dateien

| Datei | Beschreibung |
| --- | --- |
| `index.html` | Hauptpräsentation der Werkstatt, Leistungen, Vorteile und Kontakt. |
| `style.css` | Alle Styles der Hauptseite inklusive Variablen und Responsivität. |
| `script.js` | Leere Datei, vorbereitet für zukünftige Skripte. |
| `error404.html` | Einfache Seite für nicht existierende Adressen. |
| `server.html` | Internes Verzeichnis der einzelnen visuellen Varianten. |
| `predloha/predloha.html` | Grundvorlage für neue Unterseiten. |
| `navrhy/` | Historische und experimentelle Designvarianten. |
| `documentation/` | Dokumentation, PDF-Broschüren und Übersetzungsunterlagen. |

---

## Verwendete Technologien

Das Projekt ist bewusst technologisch anspruchslos. Es verwendet kein Framework, keinen Bundler und keine Bibliothek, die eine Installation erfordern würde.

- **HTML5** – semantische Struktur der Seiten.
- **CSS3** – eigene Styles, CSS-Variablen, Flexbox, Grid, Media Queries.
- **Vanilla JavaScript** – die Datei `script.js` ist für zukünftige Interaktivität vorbereitet.
- **Google Fonts** – die Schriften `Archivo`, `Plus Jakarta Sans` und `Inter`.
- **Eigene Bilder** – Fotos der Leistungen, Logos und Banner im Ordner `img/`.

Vorteile dieses Ansatzes:

- keine Abhängigkeit von Node.js, npm oder einem anderen Ökosystem,
- sofortiges Laden und einfaches Debugging,
- einfaches Deployment auf jedem Hosting,
- minimales Risiko für Sicherheitslücken,
- lange Lebensdauer ohne regelmäßige Aktualisierung von Abhängigkeiten.

---

## Design und visueller Stil

Die Website verwendet ein dunkles, technisches und hochwertiges Erscheinungsbild mit einem markanten orangefarbenen Akzent. Das Design ist über CSS-Variablen in `:root` definiert, sodass eine Änderung der Farbpalette nur wenige Zeilen erfordert.

### Farbpalette

| Variable | Wert | Verwendung |
| --- | --- | --- |
| `--ink` | `#0b0d0f` | grundlegender dunkler Hintergrund |
| `--panel` | `#121518` | Panels, Header, Footer |
| `--panel-2` | `#171b1f` | sekundäre Panels |
| `--line` | `rgba(255,255,255,0.12)` | feine Linien und Trennungen |
| `--text` | `#e8edf1` | Haupttext |
| `--muted` | `#9aa3ab` | ergänzender und gedämpfter Text |
| `--accent` | `#ff5a1f` | orangefarbener Akzent, Hover-Zustände |
| `--accent-dark` | `#d9430c` | dunklere Variante des Akzents |
| `--paper` | `#f4f5f6` | helle Flächen |
| `--radius` | `14px` | Eckenrundung |

### Typografie

- **Archivo** – markante Überschriften und Logo,
- **Plus Jakarta Sans** – ergänzende Überschriften,
- **Inter** – normaler Text, Absätze und Navigation.

### Prinzipien

- dunkler Hintergrund mit feinen Verläufen und Linien,
- Orange als einziger markanter Akzent,
- große, selbstbewusste Überschriften,
- luftige Abstände und ein klares Raster,
- maximale Inhaltsbreite von etwa `1100 px`,
- fließende Hover-Übergänge bei Links und Buttons.

---

## Projekt starten

Da es sich um eine statische Website handelt, ist weder eine Installation noch ein Build erforderlich.

### 1. Direkt im Browser öffnen

Es genügt, auf `index.html` zu doppelklicken oder die Datei im Browser zu öffnen. Diese Methode ist am schnellsten, jedoch können sich einige Browserfunktionen anders verhalten als auf einem echten Server.

### 2. VS Code + Live Server

1. Öffnen Sie den Projektordner in VS Code.
2. Installieren Sie die Erweiterung **Live Server**.
3. Klicken Sie mit der rechten Maustaste auf `index.html` und wählen Sie **Open with Live Server**.

### 3. Python

Wenn Python installiert ist:

```bash
python -m http.server 8000
```

Öffnen Sie anschließend `http://localhost:8000`.

### 4. Node.js

Wenn Node.js installiert ist:

```bash
npx serve .
```

Die Adresse wird im Terminal ausgegeben, üblicherweise `http://localhost:3000`.

---

## Seiten und Navigation

| Seite | Datei | Status |
| --- | --- | --- |
| Start / Home | `index.html` | fertig |
| Leistungen | `leistungen/index.html` | fertig |
| Über uns | `uberUns/index.html` | fertig |
| Galerie | `galerie/index.html` | fertig (Lightbox) |
| Kontakte | `kontakte/index.html` | fertig (Formular öffnet E-Mail-Programm) |
| Datenschutz | `datenschutz/index.html` | Text fertig, Platzhalter ergänzen |
| Impressum | `impressum/index.html` | Text fertig, Platzhalter ergänzen |
| Error 404 | `error404.html` | fertig |
| Internes Verzeichnis | `server.html` | Hilfsdatei |

Die Navigation auf der Hauptseite verweist derzeit bei einem Teil der Einträge auf `error404.html`. Nach Fertigstellung der Inhalte der Unterseiten ist es sinnvoll, die Links auf die tatsächlichen Pfade umzuschreiben, zum Beispiel:

```html
<nav><a href="leistungen/index.html">Leistungen</a></nav>
<nav><a href="uberUns/index.html">Über uns</a></nav>
<nav><a href="galerie/index.html">Galerie</a></nav>
<nav><a href="kontakte/index.html">Kontakte</a></nav>
```

---

## Kontaktdaten

Im Footer der Website verwendete Angaben:

- **Telefon:** `+49 174 3183987`
- **E-Mail:** `autowerkstatt.halle7@gmx.de`
- **Standort:** Vohenstrauß, Deutschland
- **Termine:** nach vorheriger Vereinbarung

Telefon und E-Mail sind anklickbar (`tel:` und `mailto:`), sodass auf dem Smartphone ein einziger Tipp genügt.

---

## Responsivität und Barrierefreiheit

Die Website ist so gestaltet, dass sie auf allen gängigen Bildschirmgrößen funktioniert:

- **Desktop** – volle Breite mit maximalem Inhalt und komfortabler Navigation,
- **Tablet** – angepasste Abstände und umbrechende Navigation,
- **Mobil** – verkleinerte Paddings, lesbare Überschriften und gestapelte Navigation.

Zu den verwendeten Techniken gehören:

- `meta viewport` in allen HTML-Dateien,
- Flexbox und Grid für flexible Layouts,
- `clamp()` für fließende Überschriftengrößen,
- Media Queries für kleinere Bildschirme,
- `overflow-x: hidden` als Absicherung gegen horizontales Scrollen.

Für die zukünftige Weiterentwicklung empfehlen wir, Folgendes zu ergänzen:

- sichtbare Fokus-Zustände für die Tastaturnavigation,
- `aria-label` bei Icon-Buttons,
- ausreichenden Kontrast des Textes gegenüber dem Hintergrund,
- alternative Texte bei allen Bildern,
- Berücksichtigung von `prefers-reduced-motion` bei Animationen.

---

## SEO und Performance

Das Projekt enthält grundlegende Meta-Tags und einen beschreibenden Titel. Für den produktiven Einsatz ist es sinnvoll, Folgendes zu ergänzen:

- eindeutige `<title>` und `<meta name="description">` für jede Unterseite,
- Open-Graph- und Twitter-Card-Metadaten für das Teilen in sozialen Netzwerken,
- `favicon.ico` oder ein Set moderner Icons,
- `sitemap.xml` und `robots.txt`,
- strukturierte Daten `LocalBusiness` im JSON-LD-Format,
- Canonical-URL,
- optimale Bildgrößen und das Format WebP/AVIF,
- Lazy Loading bei Bildern unterhalb des ersten Sichtbereichs.

Performance-Empfehlungen:

- große JPEG-Dateien in WebP umwandeln,
- `loading="lazy"` und `decoding="async"` setzen,
- Self-Hosting der Schriften oder `font-display: swap` erwägen,
- die Anzahl der HTTP-Anfragen minimieren,
- den Lighthouse-Score regelmäßig prüfen.

---

## Entwicklung und Konventionen

Das Projekt entstand schrittweise und kombiniert tschechische und deutsche Bezeichnungen. Wenn Sie es fortsetzen, empfehlen wir, sich an diese Regeln zu halten:

- **Website-Inhalte auf Deutsch**, Code und Dokumentation auf Tschechisch.
- Für neue Seiten von `predloha/predloha.html` ausgehen.
- Für jede Unterseite einen eigenen Ordner mit `index.html`, `style.css` und `img/` verwenden.
- Farbwerte aus den CSS-Variablen beziehen, nicht fest im Code schreiben.
- Den dunklen visuellen Stil und den orangefarbenen Akzent beibehalten.
- Vor dem Commit Links und die Darstellung auf dem Smartphone prüfen.
- Große Experimente und Designvarianten in `navrhy/` ablegen, nicht in der Produktionsversion.

### Empfohlenes Vorgehen beim Hinzufügen einer neuen Seite

1. Kopieren Sie den Ordner `predloha/` und benennen Sie ihn um.
2. Bearbeiten Sie `index.html` – Titel, Inhalt, Navigation.
3. Ergänzen Sie Bilder im zugehörigen Ordner `img/`.
4. Fügen Sie einen Link in der Navigation der Hauptseite hinzu.
5. Prüfen Sie die relativen Pfade (`../img/`, `../style.css`).
6. Testen Sie auf Desktop und Smartphone.

---

## Roadmap

- [x] Grundlegende einseitige Präsentation.
- [x] Bereiche für Leistungen, Vorteile und Vorstellung der Werkstatt.
- [x] Kontaktdaten und Footer.
- [x] Erstellung der Unterseiten-Ordner mit `index.html`, `style.css` und `img/`.
- [x] Tatsächliche Inhalte der Unterseiten ergänzen.
- [x] Navigation der Hauptseite mit den neuen Unterseiten verknüpfen.
- [x] Fotogalerie mit Lightbox erstellen.
- [x] Kontaktformular mit Validierung hinzufügen (öffnet E-Mail-Programm).
- [ ] Rechtliche Texte fertigstellen (Platzhalter für USt-IdNr. und Hosting ergänzen).
- [ ] Bilder optimieren und in WebP umwandeln.
- [ ] Favicon und Metadaten für das Teilen hinzufügen.
- [ ] `sitemap.xml` und `robots.txt` erstellen.
- [ ] Barrierefreiheit und Lighthouse-Score prüfen.
- [ ] Interne Dateien (`navrhy/`, `server.html`) aus der Produktion entfernen oder verbergen.
- [ ] Website auf eigener Domain deployen.

---

## Dokumentation

Der Ordner `documentation/` enthält Unterlagen, die nicht Teil der Website selbst sind, aber als Informations- und Inspirationsquelle dienen:

- PDF-Broschüren von Herstellern und Ausstattung,
- übersetzte Dokumente,
- Notizen zu Inhalten und Ideen,
- Tabellen zu Farben und fehlenden Teilen,
- textliche Notizen zum Projekt.

Diese Dateien sind für den Betrieb der Website nicht erforderlich und sollten beim Deployment aus dem Produktionszweig ausgeschlossen werden.

---

## Deployment

### GitHub Pages

1. Laden Sie das Projekt in ein Repository auf GitHub hoch.
2. Öffnen Sie in den Repository-Einstellungen **Settings → Pages**.
3. Wählen Sie als Quelle den Branch `main` und den Ordner `/ (root)`.
4. Speichern Sie die Einstellungen und warten Sie auf die Generierung der Adresse.

### Netlify

1. Melden Sie sich bei Netlify an.
2. Wählen Sie **Add new site → Import an existing project**.
3. Verbinden Sie das GitHub-Repository.
4. Lassen Sie das Build command leer und setzen Sie das Publish directory auf `.`.

### Klassisches Hosting

Laden Sie einfach den Inhalt des Repositories per FTP in das Wurzelverzeichnis der Website hoch. Stellen Sie sicher, dass `index.html` direkt im Wurzelverzeichnis liegt und alle relativen Pfade erhalten bleiben.

### Eigene Domain

Nach dem Deployment empfehlen wir, Folgendes einzurichten:

- DNS-Einträge gemäß dem Hosting-Anbieter,
- HTTPS-Zertifikat (bei GitHub Pages, Netlify und Vercel in der Regel automatisch),
- Weiterleitung von `www` auf die Domain ohne `www` oder umgekehrt,
- Aktualisierung der Canonical-URL und der Open-Graph-Metadaten.

---

## Mitwirken

Das Projekt ist klein und wird primär vom Autor gepflegt. Wenn Sie beitragen möchten:

1. Erstellen Sie einen neuen Branch mit einem aussagekräftigen Namen.
2. Nehmen Sie Änderungen in kleinen und verständlichen Commits vor.
3. Stellen Sie sicher, dass die Website lokal funktioniert und keine Links ins Leere führen.
4. Öffnen Sie einen Pull Request mit einer kurzen Beschreibung der Änderung.
5. Fügen Sie bei visuellen Änderungen einen Screenshot vorher und nachher bei.

Empfohlene Formate für Commit-Nachrichten:

```text
feat: Fotogalerie hinzugefügt
fix: Link in der Navigation korrigiert
style: Anpassung von Farben und Abständen
docs: README aktualisiert
```

---

## Autor und Lizenz

Das Projekt wurde von **Yrusho** erstellt und wird für die reale Nutzung durch die Autowerkstatt Halle 7 gepflegt.

Repository: [github.com/Yrusho/AUTOWERKSTATTHALLE7](https://github.com/Yrusho/AUTOWERKSTATTHALLE7)

Dieses Projekt ist für eine konkrete kommerzielle Website bestimmt. Sofern nicht ausdrücklich anders angegeben, werden die Quelldateien, Fotografien und Texte nicht unter einer Open-Source-Lizenz bereitgestellt, und alle Rechte bleiben vorbehalten. Für die Nutzung von Teilen des Projekts ist die Zustimmung des Autors erforderlich.

---

## Danksagung

Danke an alle, die an der Erstellung von Unterlagen, Übersetzungen, Fotografien und Feedback zum Design mitgewirkt haben. Ein besonderer Dank gilt der Familie und Freunden, die das Projekt bei seiner Entstehung unterstützt haben.

---

<p align="center">
  <strong>Autowerkstatt Halle 7</strong><br>
  Kfz- und Karosserie-Werkstatt in Vohenstrauß<br>
  <a href="tel:+491743183987">+49 174 3183987</a> · <a href="mailto:autowerkstatt.halle7@gmx.de">autowerkstatt.halle7@gmx.de</a>
</p>
