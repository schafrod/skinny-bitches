# STAND — Skinny Bitches (skinny-bitches.ch)

> **Stichtag: 11.12.2026.** Nur der gültige Stand, max. ~150 Zeilen. Überschreiben statt anhängen; Erledigtes und Überholtes raus. Technik, Aufbau und Herleitungen: `ENTWICKLUNG.md`. Bei Widerspruch gilt STAND.md.

## Eckdaten
| Feld | Wert |
|---|---|
| Projekt | Privates Lauf-Spassprojekt «Skinny Bitches — In Kilo Veritas», Boltigen |
| Ziel | Wöchentlich Läufe + Wägungen erzählen (Logbuch, Kurven, Hall of Shame) |
| Ablage OneDrive | keine |
| Live | https://www.skinny-bitches.ch (GitHub Pages, Push auf `main` = live, Repo öffentlich) |

## Ablauf pro Eintrag
- **Mo Lauf** (km-only, +3,41 pro Ogi-Weg inkl. Anaconda-Loop) · **Do Wägung** (Gewicht, km gleich).
- Chrigu liefert Zahlen + Textfragmente → Claude macht Textvorschlag (3. Person, Chronisten-Stil) → Chrigu gibt Go oder eigene Version → eintragen in `data.js`, lokal prüfen (`.claude/launch.json` «skinny», Port 8088), committen, **sofort pushen** (Freigabe seit 24.09.2026).
- Im selben Commit nachführen: `STAND.md` (Zahlen unten) und `ENTWICKLUNG.md` («Stand der Zahlen», «Daten bis»).
- Fotos/Flyer: `assets/runs/JJJJ-MM-TT/<slug>.jpg` + `<slug>-t.jpg`, im Log-Eintrag `photoDir` + `photos`.

## Aktueller Stand (Daten bis 10.12.2026)
| Person | kg (Δ seit Start) | km total |
|---|---|---|
| Chrigu «El Gordo» | 153,1 (−12,2; Bestwert 152,5 am 3.12.) | 113,40 |
| Severin «Rocket-Man» | 145,7 (−3,3; Bestwert 145,5 am 12.11.) | 73,90 |
| Lars «Mr. Sexybless» (Coach) | 82,5 (−2,0) | 22,61 |
| Mika (Gedenk-Karte, vermisst) | ≈81,2 | 3,41 |

- Logbuch: 57 Einträge (Juni 11 / Juli 10 / Aug 9 / Sep 8 / Okt 7 / Nov 9 / Dez 3).
- 23.11.: Ogi-Weg zu nass → Chrigu+Severin Simme–Lehnwäldli 4,02 km (nachgetragen 26.11.).
- 02.11.: kein Lauf (El Gordo Männergrippe), Scherz-Eintrag «Einen Bären aufbinden» mit 3 KI-Fotos, keine km.
- 26.10.: statt Lauf Dornen-Rodung in der Hausmatte (keine km), Eintrag mit 2 Fotos. Ältere Monate klappen automatisch ins Archiv.
- 12.10.: statt Ogi-Weg Gusti-Zügeln Bergblick → Beret (GPX 4,01 km, 315 hm abwärts), auch Lars gutgeschrieben; Eintrag mit 2 Fotos (`assets/runs/2026-10-12/`).
- Wägewerte stehen im WhatsApp-Chat «Skinny Bitches» (via Beeper lesbar). Pädu Kropf = El Barbudo, Mathias Kropf = El Corto (beide nur im Text, nicht in der Wertung).
- Woche 05.–09.10.: keine Daten (Ferien).
- Versionen: `css/style.css?v=35`, `js/main.js?v=26` (bei CSS/JS-Änderung erhöhen).

## Pendenzen
- [ ] Nächster Lauf Mo 14.12., Wägung Do 17.12.2026.
- [ ] Google Search Console: Indexierungs-Status prüfen (Domain-Property `skinny-bitches.ch`, Sitemap als volle URL).

## Offene Ideen (angeboten, nicht entschieden)
- Medien-Pitch Lokalpresse, Sponsoren-One-Pager, Social-Content-System, Hero-Zeile für Erstbesucher.

## Wichtige Dateien
| Was | Repo |
|---|---|
| Wochendaten + Logbuch | `data.js` |
| Aufbau + Texte | `index.html` |
| Rendering (Karten, Charts, Logbuch, Ticker) | `js/main.js` |
| Übergabe/Technik | `ENTWICKLUNG.md` |
