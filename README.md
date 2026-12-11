# Café EisBar – Website

Website für die Café EisBar (Eisbar & Venezia), Ruhrpromenade 1, 45468 Mülheim an der Ruhr.
Gebaut von KSKN Studio.

## Aufbau

Mehrseitige Website (besser für Google: jede Seite hat eigenen Titel, eigene Beschreibung und eine H1 mit Ort).

| Seite | Datei | Zielt auf Suchen wie |
|---|---|---|
| Start | `index.html` | Eiscafé Mülheim Ruhrpromenade, Eisbar Mülheim |
| Sorten | `sorten/index.html` | Eissorten, Pistazieneis Mülheim |
| Eiskarte | `eiskarte/index.html` | Spaghettieis Mülheim, Eisbecher, Preise, Allergene |
| Feiern | `feiern/index.html` | Kindergeburtstag Eiscafé Mülheim, Feier an der Ruhr, Gutscheine |
| Jobs | `jobs/index.html` | Jobs Eiscafé Mülheim, Minijob (mit schema.org JobPosting) |
| Anfahrt | `anfahrt/index.html` | Eisbar Mülheim Öffnungszeiten |
| Impressum, Datenschutz | `impressum/`, `datenschutz/` | **noch Platzhalter** |

- `css/stil.css`: das ganze Design, `js/seite.js`: Menü, Sortenfilter, Saison/Öffnungsstatus, Einblenden.
- Kopf (Menü) und Footer stehen in jeder Seite. Bei Änderungen dort alle Seiten anpassen.
- `img/`: Fotos als WebP, Logo, Favicon. `fonts/`: Saira Condensed und DM Sans, selbst gehostet (SIL Open Font License, Lizenzen liegen bei).

Kein Build-Schritt, keine externen Skripte, keine Google Fonts. Die Seite läuft auf jedem statischen Hosting.

## Lokal ansehen

```
python -m http.server 8123
```

Dann http://localhost:8123 öffnen.

## Pflege

- **Saison und Winterpause** schalten automatisch um. Die Termine stehen in `js/seite.js`:
  `const saison = { von: "02-10", bis: "11-15" };`
- **Öffnungszeiten** stehen an drei Stellen: Tabelle `#zeiten` (Start und Anfahrt), Footer aller Seiten und das Objekt `zeiten` in `js/seite.js`.
- **Google-Daten** (schema.org `IceCreamShop`) stehen im `<head>` von Start und Anfahrt. Die Winterpause dort (`validFrom`/`validThrough`) jedes Jahr anpassen.

## Offen vor dem Livegang

- `<meta name="robots" content="noindex, nofollow">` aus **allen** Seiten entfernen (gerade nur Vorschau).
- Eigene Domain einrichten, dann `canonical`-Links und eine `sitemap.xml` mit den echten Adressen ergänzen und in der Google Search Console einreichen.
- Google-Unternehmensprofil mit Website-Link, Zeiten und Fotos abgleichen (wichtigster Faktor für lokale Suche).

- Impressum und Datenschutz ausfüllen.
- Bewerbungs-E-Mail bestätigen: `park-service@arcor.de` oder `park-services@arcor.de`.
- Original-Logodatei (SVG/PNG) statt des freigestellten Fotos.
