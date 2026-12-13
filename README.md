# Weihnachtsabend bei Björn

Private Einladungsseite für den Weihnachtsabend am **19.12.2026** – mit Menü, Krimi, Wichteln, Dresscode und Anfahrt.

Gebaut mit [Astro](https://astro.build) (statisches HTML, kaum JavaScript), veröffentlicht über **GitHub Pages**.

## Inhalte ändern (Platzhalter ausfüllen)

Alle Texte stehen in **einer Datei**: [`src/data/event.ts`](src/data/event.ts)

Platzhalter sind mit `null` markiert. Einfach ersetzen, z. B.:

```ts
dinnerTime: '19:30 Uhr',
// Menü
{ course: 'Hauptgang', dish: 'Rinderfilet mit Rotweinjus', description: 'Kartoffelgratin, Bohnen im Speckmantel' },
// Wichteln
budget: '15 €',
// Dresscode
title: 'Festlich elegant',
description: 'Gerne in Grün, Gold oder Rot.',
```

Solange ein Wert `null` ist, zeigt die Seite automatisch „Wird noch verraten“ bzw. „Folgt“ an.

## Lokal ansehen

```bash
npm install      # einmalig
npm run dev      # Entwicklungsserver mit Live-Reload → http://localhost:4321
```

## Veröffentlichen auf GitHub Pages

1. Neues Repository auf GitHub anlegen und den Code pushen (Branch `main`).
2. Im Repository: **Settings → Pages → Build and deployment → Source: „GitHub Actions“**.
3. Fertig – jeder Push auf `main` baut und veröffentlicht die Seite automatisch
   (Workflow: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).

Die Adresse lautet dann `https://<benutzername>.github.io/<repo-name>/`.
Pfade und Links passen sich automatisch an – egal ob Unterordner oder eigene Domain.

## Privatsphäre

- Die Seite ist per `noindex`-Meta-Tag für Suchmaschinen gesperrt.
- Sie ist aber **nicht passwortgeschützt**: Wer den Link kennt, kann sie öffnen.
- Bei kostenlosen GitHub-Accounts muss das Repository für Pages **öffentlich** sein.
- Schriften und Bilder liegen lokal im Projekt (keine Google Fonts, kein Tracking).
  Nur die eingebettete Karte lädt Kacheln von OpenStreetMap.

## Struktur

```
src/
├── data/event.ts            ← Alle Inhalte & Platzhalter
├── components/              ← Hero, Menü, Krimi, Wichteln, Dresscode, Anfahrt …
├── assets/images/           ← Fotos (Unsplash, automatisch optimiert zu AVIF/WebP)
├── pages/index.astro        ← Die Seite
├── pages/weihnachtsabend.ics.ts  ← Kalender-Download („In den Kalender“)
└── styles/global.css        ← Farben, Schriften, Design-Tokens
```

Fotos: [Unsplash](https://unsplash.com) (frei nutzbar unter der Unsplash-Lizenz).
