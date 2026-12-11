# Café EisBar – Website

Website für die Café EisBar (Eisbar & Venezia), Ruhrpromenade 1, 45468 Mülheim an der Ruhr.
Gebaut von KSKN Studio.

## Aufbau

- `index.html`: die ganze Startseite. CSS und JavaScript stehen mit in der Datei.
- `impressum.html`, `datenschutz.html`: **noch Platzhalter**, vor dem Livegang vom Betreiber ausfüllen lassen.
- `img/`: Fotos als WebP, Logo, Favicon.
- `fonts/`: Saira Condensed und DM Sans, selbst gehostet (SIL Open Font License, Lizenzen liegen bei).

Kein Build-Schritt, keine externen Skripte, keine Google Fonts. Die Seite läuft auf jedem statischen Hosting.

## Lokal ansehen

```
python -m http.server 8123
```

Dann http://localhost:8123 öffnen.

## Pflege

- **Saison und Winterpause** schalten automatisch um. Die Termine stehen im Skript am Ende von `index.html`:
  `const saison = { von: "02-10", bis: "11-15" };`
- **Öffnungszeiten** stehen an drei Stellen: Tabelle `#zeiten`, Footer und das Objekt `zeiten` im Skript.
- **Google-Daten** (schema.org `IceCreamShop`) stehen oben im `<head>`. Die Winterpause dort (`validFrom`/`validThrough`) jedes Jahr anpassen.

## Offen vor dem Livegang

- `<meta name="robots" content="noindex, nofollow">` in `index.html` entfernen (gerade nur Vorschau).

- Impressum und Datenschutz ausfüllen.
- Bewerbungs-E-Mail bestätigen: `park-service@arcor.de` oder `park-services@arcor.de`.
- Original-Logodatei (SVG/PNG) statt des freigestellten Fotos.
