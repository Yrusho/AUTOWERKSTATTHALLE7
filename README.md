# Autowerkstatt Halle 7

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Yes-ff5a1f?style=for-the-badge)
![No dependencies](https://img.shields.io/badge/Dependencies-none-0b0d0f?style=for-the-badge)

> **Kompetente Reparatur, Wartung und Service – schnell, zuverlässig und zu fairen Preisen.**

Oficiální webová prezentace pro **Autowerkstatt Halle 7** – Kfz- und Karosserie-Werkstatt ve Vohenstraußu. Projekt je postavený jako čistě statický web bez jakéhokoliv frameworku, build kroku nebo závislostí. Stačí otevřít `index.html` a web funguje.

---

## Obsah

- [O projektu](#o-projektu)
- [Co web obsahuje](#co-web-obsahuje)
- [Struktura projektu](#struktura-projektu)
- [Použité technologie](#použité-technologie)
- [Design a vizuální styl](#design-a-vizuální-styl)
- [Spuštění projektu](#spuštění-projektu)
- [Stránky a navigace](#stránky-a-navigace)
- [Kontaktní údaje](#kontaktní-údaje)
- [Responzivita a dostupnost](#responzivita-a-dostupnost)
- [SEO a výkon](#seo-a-výkon)
- [Vývoj a konvence](#vývoj-a-konvence)
- [Roadmapa](#roadmapa)
- [Dokumentace](#dokumentace)
- [Nasazení](#nasazení)
- [Přispívání](#přispívání)
- [Autor a licence](#autor-a-licence)

---

## O projektu

Autowerkstatt Halle 7 je malá rodinná autoservisní dílna zaměřená na osobní přístup, poctivou práci a férové ceny. Tento repozitář obsahuje webovou prezentaci, která má potenciálním zákazníkům rychle a srozumitelně představit nabízené služby, představit dílnu a jejího majitele a nabídnout snadný způsob, jak se spojit nebo si domluvit termín.

Web je záměrně řešený jako **jednoduchá statická stránka**. Neobsahuje žádný CMS, databázi ani serverovou logiku. Díky tomu je možné ho hostovat prakticky kdekoliv – od klasického webhostingu přes GitHub Pages až po Netlify nebo Vercel – a to bez nutnosti instalovat cokoliv dalšího.

Hlavní cíle projektu:

- nabídnout jasný přehled služeb autoservisu,
- vybudovat důvěru prostřednictvím sekce „Warum wir?“ a „Über uns“,
- zpřístupnit telefonní číslo a e-mail na jednom viditelném místě,
- působit moderně, tmavě a technicky, ale zároveň příjemně a důvěryhodně,
- zajistit bezproblémové zobrazení na počítači, tabletu i telefonu.

Celá komunikace na webu probíhá v **němčině**, protože cílovou skupinou jsou zákazníci v Německu, konkrétně v oblasti Vohenstraußu a okolí. Kód, komentáře a tento README jsou vedené v češtině.

---

## Co web obsahuje

### Hlavní stránka

Hlavní stránka (`index.html`) je koncipovaná jako jednostránková prezentace s postupně navazujícími sekcemi:

1. **Hlavička a navigace** – logo, odkazy na Start, Leistungen, Über uns, Galerie a Kontakte.
2. **Hero sekce** – hlavní nadpis, podtitul a výrazné tlačítko pro domluvení termínu nebo zavolání.
3. **Unsere Leistungen** – přehled hlavních služeb v přehledné mřížce:
   - Kundendienst – pravidelný servis podle doporučení výrobce,
   - Karosserie & Unfallinstandsetzung – opravy karoserie a po nehodě,
   - Reifendienst – přezouvání a sezónní výměna pneumatik,
   - Klimaservice – údržba a plnění klimatizace.
4. **Warum wir?** – osobní, kompetentní a spolehlivý přístup, konzultace přímo u vozidla.
5. **Warum Autowerkstatt Halle 7?** – podrobnější argumentace:
   - osobní kontakt a přímá komunikace s mistrem,
   - odborná kvalifikace (Kfz- und Karosserie-Meister, staatlich geprüfter Techniker),
   - pečlivá práce a odborné opravy,
   - férové ceny a transparentní dohody,
   - široká nabídka služeb od diagnostiky po opravy po nehodě,
   - individuální řešení podle konkrétního vozidla.
6. **Über uns** – krátké představení dílny a jejího vedení.
7. **Otevírací doba / termíny** – termíny po domluvě.
8. **Patička** – telefon, e-mail, copyright a odkazy na Impressum, Datenschutz a Kontakt.

### Samostatné podstránky

Projekt nově obsahuje i připravené složky pro jednotlivé podstránky. Každá z nich má vlastní `index.html`, vlastní `style.css` a složku `img` pro obrázky:

```text
leistungen/    – stránka služeb
uberUns/       – stránka o dílně
galerie/       – fotogalerie
kontakte/      – kontaktní stránka
datenschutz/   – zásady ochrany osobních údajů
impressum/     – právní údaje (Impressum)
```

Tyto stránky jsou zatím připravené jako základ s hlavičkou, navigací, obsahem a patičkou. Jejich obsah je možné postupně doplňovat.

---

## Struktura projektu

```text
AUTOWERKSTATTHALLE7/
│
├── index.html              # hlavní stránka webu
├── style.css               # globální styly hlavní stránky
├── script.js               # místo pro budoucí JavaScript
├── error404.html           # vlastní stránka pro chybu 404
├── server.html             # pomocná rozcestníková stránka s návrhy
├── README.md               # tento dokument
│
├── img/                    # obrázky hlavní stránky
│   ├── banner.jpeg
│   ├── klima.jpeg
│   ├── kundendienst.jpeg
│   ├── reifen.jpeg
│   ├── unfall.jpeg
│   ├── rovenaciRam.jpg
│   ├── black/              # logo a banner v tmavé variantě
│   └── white/              # logo v bílé variantě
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
├── predloha/               # šablona pro tvorbu dalších stránek
│   ├── predloha.html
│   ├── style.css
│   └── img/
│
├── navrhy/                 # alternativní vizuální návrhy (var1–var13)
│   ├── var1/
│   ├── var2/
│   └── ...
│
└── documentation/          # podklady, brožury, překlady a poznámky
```

### Klíčové soubory

| Soubor | Popis |
| --- | --- |
| `index.html` | Hlavní prezentace dílny, služby, výhody a kontakt. |
| `style.css` | Veškeré styly hlavní stránky včetně proměnných a responzivity. |
| `script.js` | Prázdný soubor připravený pro budoucí skripty. |
| `error404.html` | Jednoduchá stránka pro neexistující adresy. |
| `server.html` | Interní rozcestník na jednotlivé vizuální varianty. |
| `predloha/predloha.html` | Základní šablona pro nové podstránky. |
| `navrhy/` | Historické a experimentální varianty designu. |
| `documentation/` | Dokumentace, PDF brožury a překladové podklady. |

---

## Použité technologie

Projekt je záměrně technologicky nenáročný. Nepoužívá žádný framework, bundler ani knihovnu, která by vyžadovala instalaci.

- **HTML5** – sémantická struktura stránek.
- **CSS3** – vlastní styly, CSS proměnné, flexbox, grid, media queries.
- **Vanilla JavaScript** – soubor `script.js` je připravený pro budoucí interaktivitu.
- **Google Fonts** – písma `Archivo`, `Plus Jakarta Sans` a `Inter`.
- **Vlastní obrázky** – fotografie služeb, loga a banner ve složce `img/`.

Výhody tohoto přístupu:

- nulová závislost na Node.js, npm nebo jiném ekosystému,
- okamžité načtení a snadné ladění,
- jednoduché nasazení na jakýkoliv hosting,
- minimální riziko bezpečnostních zranitelností,
- dlouhá životnost bez nutnosti pravidelných aktualizací závislostí.

---

## Design a vizuální styl

Web používá tmavý, technický a prémiový vzhled s výrazným oranžovým akcentem. Design je definovaný pomocí CSS proměnných v `:root`, takže změna barevné palety je otázkou několika řádků.

### Barevná paleta

| Proměnná | Hodnota | Použití |
| --- | --- | --- |
| `--ink` | `#0b0d0f` | základní tmavé pozadí |
| `--panel` | `#121518` | panely, hlavička, patička |
| `--panel-2` | `#171b1f` | sekundární panely |
| `--line` | `rgba(255,255,255,0.12)` | jemné linky a oddělovače |
| `--text` | `#e8edf1` | hlavní text |
| `--muted` | `#9aa3ab` | doplňkový a tlumený text |
| `--accent` | `#ff5a1f` | oranžový akcent, hover stavy |
| `--accent-dark` | `#d9430c` | tmavší varianta akcentu |
| `--paper` | `#f4f5f6` | světlé plochy |
| `--radius` | `14px` | zaoblení rohů |

### Typografie

- **Archivo** – výrazné nadpisy a logo,
- **Plus Jakarta Sans** – doplňkové nadpisy,
- **Inter** – běžný text, odstavce a navigace.

### Principy

- tmavé pozadí s jemnými přechody a linkami,
- oranžová jako jediný výrazný akcent,
- velké, sebevědomé nadpisy,
- vzdušné rozestupy a čistá mřížka,
- maximální šířka obsahu kolem `1100 px`,
- plynulé hover přechody u odkazů a tlačítek.

---

## Spuštění projektu

Protože jde o statický web, nepotřebujete žádnou instalaci ani build.

### 1. Otevření přímo v prohlížeči

Stačí dvojkliknout na `index.html` nebo soubor otevřít v prohlížeči. Tento způsob je nejrychlejší, ale některé funkce prohlížeče se mohou chovat odlišně než na skutečném serveru.

### 2. VS Code + Live Server

1. Otevřete složku projektu ve VS Code.
2. Nainstalujte rozšíření **Live Server**.
3. Klikněte pravým tlačítkem na `index.html` a zvolte **Open with Live Server**.

### 3. Python

Pokud máte nainstalovaný Python:

```bash
python -m http.server 8000
```

Poté otevřete `http://localhost:8000`.

### 4. Node.js

Pokud máte nainstalovaný Node.js:

```bash
npx serve .
```

Adresa bude vypsána v terminálu, obvykle `http://localhost:3000`.

---

## Stránky a navigace

| Stránka | Soubor | Stav |
| --- | --- | --- |
| Start / Home | `index.html` | hotovo |
| Leistungen | `leistungen/index.html` | základ připraven |
| Über uns | `uberUns/index.html` | základ připraven |
| Galerie | `galerie/index.html` | základ připraven |
| Kontakte | `kontakte/index.html` | základ připraven |
| Datenschutz | `datenschutz/index.html` | základ připraven |
| Impressum | `impressum/index.html` | základ připraven |
| Error 404 | `error404.html` | hotovo |
| Interní rozcestník | `server.html` | pomocný soubor |

Navigace na hlavní stránce v současnosti odkazuje část položek na `error404.html`. Po dokončení obsahu podstránek je vhodné odkazy přepsat na skutečné cesty, například:

```html
<nav><a href="leistungen/index.html">Leistungen</a></nav>
<nav><a href="uberUns/index.html">Über uns</a></nav>
<nav><a href="galerie/index.html">Galerie</a></nav>
<nav><a href="kontakte/index.html">Kontakte</a></nav>
```

---

## Kontaktní údaje

Údaje použité v patičce webu:

- **Telefon:** `+49 174 3183987`
- **E-mail:** `autowerkstatt.halle7@gmx.de`
- **Lokalita:** Vohenstrauß, Německo
- **Termíny:** po předchozí domluvě

Telefon i e-mail jsou klikatelné (`tel:` a `mailto:`), takže na mobilu stačí jedno klepnutí.

---

## Responzivita a dostupnost

Web je navržený tak, aby fungoval na všech běžných velikostech obrazovky:

- **Desktop** – plná šířka s maximálním obsahem a pohodlnou navigací,
- **Tablet** – přizpůsobené rozestupy a zalamování navigace,
- **Mobil** – zmenšené paddings, čitelné nadpisy a skládaná navigace.

Mezi použité techniky patří:

- `meta viewport` ve všech HTML souborech,
- flexbox a grid pro pružné rozložení,
- `clamp()` pro plynulou velikost nadpisů,
- media queries pro menší obrazovky,
- `overflow-x: hidden` jako pojistka proti vodorovnému scrollování.

Pro budoucí rozvoj doporučujeme doplnit:

- viditelné focus stavy pro klávesnicovou navigaci,
- `aria-label` u ikonových tlačítek,
- dostatečný kontrast textu vůči pozadí,
- alternativní texty u všech obrázků,
- respektování `prefers-reduced-motion` u animací.

---

## SEO a výkon

Projekt obsahuje základní meta tagy a popisný titulek. Pro produkční nasazení je vhodné doplnit:

- unikátní `<title>` a `<meta name="description">` pro každou podstránku,
- Open Graph a Twitter Card metadata pro sdílení na sociálních sítích,
- `favicon.ico` nebo sadu moderních ikon,
- `sitemap.xml` a `robots.txt`,
- strukturovaná data `LocalBusiness` ve formátu JSON-LD,
- canonical URL,
- optimální velikosti obrázků a formát WebP/AVIF,
- lazy loading u obrázků pod prvním zobrazením.

Výkonnostní doporučení:

- převést velké JPEG soubory na WebP,
- nastavit `loading="lazy"` a `decoding="async"`,
- zvážit self-hosting fontů nebo `font-display: swap`,
- minimalizovat počet HTTP požadavků,
- průběžně kontrolovat Lighthouse skóre.

---

## Vývoj a konvence

Projekt vznikal postupně a kombinuje české a německé názvy. Pokud budete pokračovat, doporučujeme držet se těchto pravidel:

- **Obsah webu v němčině**, kód a dokumentace v češtině.
- Pro nové stránky vycházet z `predloha/predloha.html`.
- Pro každou podstránku používat vlastní složku s `index.html`, `style.css` a `img/`.
- Barevné hodnoty brát z CSS proměnných, ne je psát natvrdo.
- Zachovat tmavý vizuální styl a oranžový akcent.
- Před commitem zkontrolovat odkazy a zobrazení na mobilu.
- Velké experimenty a varianty designu ukládat do `navrhy/`, ne do produkční verze.

### Doporučený postup přidání nové stránky

1. Zkopírujte složku `predloha/` a přejmenujte ji.
2. Upravte `index.html` – titulek, obsah, navigaci.
3. Doplňte obrázky do její složky `img/`.
4. Přidejte odkaz do navigace na hlavní stránce.
5. Ověřte relativní cesty (`../img/`, `../style.css`).
6. Otestujte na desktopu i mobilu.

---

## Roadmapa

- [x] Základní jednostránková prezentace.
- [x] Sekce služeb, výhod a představení dílny.
- [x] Kontaktní údaje a patička.
- [x] Vytvoření složek podstránek s `index.html`, `style.css` a `img/`.
- [ ] Doplnit skutečný obsah podstránek.
- [ ] Propojit navigaci na hlavní stránce s novými podstránkami.
- [ ] Vytvořit fotogalerii s lightboxem.
- [ ] Přidat kontaktní formulář s validací.
- [ ] Dokončit právní texty (Impressum, Datenschutz).
- [ ] Optimalizovat obrázky a převést je do WebP.
- [ ] Přidat favicon a metadata pro sdílení.
- [ ] Vytvořit `sitemap.xml` a `robots.txt`.
- [ ] Zkontrolovat přístupnost a Lighthouse skóre.
- [ ] Odstranit nebo skrýt interní soubory (`navrhy/`, `server.html`) z produkce.
- [ ] Nasadit web na vlastní doménu.

---

## Dokumentace

Složka `documentation/` obsahuje podklady, které nejsou součástí samotného webu, ale slouží jako zdroj informací a inspirace:

- PDF brožury výrobců a vybavení,
- přeložené dokumenty,
- poznámky k obsahu a nápadům,
- tabulky barev a chybějících částí,
- textové poznámky k projektu.

Tyto soubory nejsou potřeba pro běh webu a při nasazení je vhodné je z produkční větve vynechat.

---

## Nasazení

### GitHub Pages

1. Nahrajte projekt do repozitáře na GitHubu.
2. V nastavení repozitáře otevřete **Settings → Pages**.
3. Jako zdroj zvolte větev `main` a složku `/ (root)`.
4. Uložte nastavení a počkejte na vygenerování adresy.

### Netlify

1. Přihlaste se na Netlify.
2. Zvolte **Add new site → Import an existing project**.
3. Připojte GitHub repozitář.
4. Build command ponechte prázdný, publish directory nastavte na `.`.

### Klasický hosting

Stačí obsah repozitáře nahrát přes FTP do kořene webu. Ujistěte se, že `index.html` leží přímo v kořeni a všechny relativní cesty zůstaly zachované.

### Vlastní doména

Po nasazení doporučujeme nastavit:

- DNS záznamy podle poskytovatele hostingu,
- HTTPS certifikát (u GitHub Pages, Netlify i Vercelu bývá automatický),
- přesměrování z `www` na doménu bez `www` nebo naopak,
- aktualizaci canonical URL a Open Graph metadat.

---

## Přispívání

Projekt je malý a udržovaný primárně autorem. Pokud chcete přispět:

1. Vytvořte novou větev s výstižným názvem.
2. Proveďte změny v malých a srozumitelných commitech.
3. Ověřte, že web funguje lokálně a odkazy nikam nevedou do prázdna.
4. Otevřete pull request s krátkým popisem změny.
5. U vizuálních změn přiložte screenshot před a po.

Doporučené formáty commit zpráv:

```text
feat: přidána fotogalerie
fix: opraven odkaz v navigaci
style: úprava barev a rozestupů
docs: aktualizace README
```

---

## Autor a licence

Projekt vytvořil a spravuje **Yrusho** pro reálné použití autoservisem Autowerkstatt Halle 7.

Repozitář: [github.com/Yrusho/AUTOWERKSTATTHALLE7](https://github.com/Yrusho/AUTOWERKSTATTHALLE7)

Tento projekt je určený pro konkrétní komerční web. Pokud není výslovně uvedeno jinak, nejsou zdrojové soubory, fotografie ani texty poskytovány pod open-source licencí a všechna práva zůstávají vyhrazena. Pro použití částí projektu je nutné získat svolení autora.

---

## Poděkování

Díky všem, kteří se podíleli na tvorbě podkladů, překladů, fotografií a zpětné vazbě k designu. Zvláštní poděkování patří rodině a přátelům, kteří projekt podporovali při jeho vzniku.

---

<p align="center">
  <strong>Autowerkstatt Halle 7</strong><br>
  Kfz- und Karosserie-Werkstatt in Vohenstrauß<br>
  <a href="tel:+491743183987">+49 174 3183987</a> · <a href="mailto:autowerkstatt.halle7@gmx.de">autowerkstatt.halle7@gmx.de</a>
</p>
