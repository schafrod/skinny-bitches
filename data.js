/* ============================================================================
   SKINNY BITCHES — die einzige Datei, die du anfassen musst.
   ============================================================================

   WÖCHENTLICHES UPDATE (jeden Donnerstag):
   ---------------------------------------------------------------------------
   1. Trag bei "lastUpdate" das heutige Datum ein (Format: "JJJJ-MM-TT").
   2. Häng bei JEDER Person im "history"-Array UNTEN EINEN neuen Eintrag an:
            { date: "2026-06-04", weightKg: 163.1, km: 5.58 }
        - date     = Datum der Messung
        - weightKg = aktuelles Gewicht in kg (Komma als PUNKT: 163.1 nicht 163,1)
        - km       = TOTAL gelaufene Kilometer bis und mit heute (kumuliert!)
   3. Speichern, committen, pushen. Fertig. Der Rest rechnet sich von selbst:
        - BMI                -> aus Grösse + neuestem Gewicht
        - Fortschritt        -> neuestes Gewicht minus Startgewicht
        - Kurven & Ranking   -> aus der ganzen history

   KILOMETER-LOGIK: alle laufen dieselbe Runde (2,79 km). Eine Runde = +2.79.
   (Severin lief am 1.6. ausnahmsweise 1,5 Runden = 4.18 km.)

   MONTAG (Lauf) vs. DONNERSTAG (Wägung): An einem reinen Lauftag (Mo) wird NICHT
   gewogen — dann nur einen Eintrag MIT km, OHNE weightKg machen, z.B.
   { date: "2026-06-08", km: 6.20 }. So entsteht ein km-Punkt, aber kein falscher
   Wäge-Punkt in der Gewichtskurve. Am Donnerstag normal weightKg + km.

   LOGBUCH: Nach jedem Lauf (Mo) und jeder Wägung (Do) unten im "log"-Array EINEN
   Eintrag anhängen:
     { date: "JJJJ-MM-TT", typ: "lauf" | "waage", title: "Knappe Überschrift", text: "Kommentar" }.
   Der neueste Eintrag erscheint auf der Seite zuoberst UND ist als Einziger
   aufgeklappt; die älteren sind zugeklappt (man sieht Datum + Tag + title).
   Darum bei JEDEM Eintrag einen kurzen, knackigen "title" setzen (3–6 Wörter).

   STAND DER ZAHLEN: Echte Werte, Stand 4.6.2026 (erste Wägung).
   ============================================================================ */

window.SKINNY = {

  // Datum des letzten Updates (erscheint als "Stand: ...")
  lastUpdate: "2026-12-21",

  // Die Teststrecke. Quelle: SchweizMobil-Track 372593981 ("Skinny-Bitch-Track").
  route: {
    name: "Ogi-Weg",          // lokaler Name; offiziell "Skinny-Bitch-Track"
    laenge_km: 2.79,          // eine Runde (2787 m)
    hoehenmeter: 159,         // Höhenmeter Aufstieg pro Runde
    hoehe_max: 855,           // höchster Punkt (m ü. M.)
    orte: ["Schinti", "Boltigen", "Schinti"],  // Rundkurs: Start = Ziel = Schinti, via Boltigen
    url: "https://schweizmobil.ch/de/tour/372593981",  // Strecke auf SchweizMobil
    // Erweiterte Runde: Ogi-Weg + Helsana-Trails der Simme entlang ("Anaconda-Loop")
    anaconda: {
      laenge_km: 3.41,
      hoehenmeter: 200,        // aus SchweizMobil-API (totalup 199.9)
      url: "https://schweizmobil.ch/de/tour/1341889130"
    }
  },

  // Die vier. role: "trainee" (die Dicken) | "coach" (die Schlanken).
  // weightTrend: "down" = abnehmen | "up" = zunehmen (Mikas Kilo-Erbe).
  people: [

    /* ----- DIE DICKEN (Trainees) ----- */
    {
      id: "christian",
      photo: "assets/christian.jpg",
      name: "Chrigu",
      nick: "El Gordo",
      role: "trainee",
      weightTrend: "down",
      heightCm: 187,
      birthYear: 1983,
      bio: "El Gordo tippt schneller, als er rennt. Sein BMI hat mehr Hubraum als der Damen-Turnverein zusammen und JouJoux-Chips frisst er samt Spielzeug.",
      // history: ältester Eintrag zuoberst, neuester zuunterst.
      history: [
        { date: "2026-06-01", weightKg: 165.3, km: 2.79 },
        { date: "2026-06-04", weightKg: 164.1, km: 2.79 },
        // 8.6. Skinny Bitch Monday: Anaconda-Loop (3.41 km) solo gelaufen, keine Wägung -> nur km
        { date: "2026-06-08", km: 6.20 },
        // 9.6. Skinny Bitch Tuesday: Ogi + Anaconda-Loop (+3.41 km)
        { date: "2026-06-09", km: 9.61 },
        // 11.6. Wägung (kein Lauf -> km gleich)
        { date: "2026-06-11", weightKg: 164.7, km: 9.61 },
        // 15.6. Skinny Bitch Monday: nur Ogi-Weg (kein Anaconda) -> +2.79, ohne Lars/Mika
        { date: "2026-06-15", km: 12.40 },
        // 17.6. Cheat-Day-Lauf: Chrigu solo, Ogi-Weg -> +2.79
        { date: "2026-06-17", km: 15.19 },
        // 18.6. Wägung (kein Lauf -> km gleich): grosser Sprung dank Schleichlauf
        { date: "2026-06-18", weightKg: 160.8, km: 15.19 },
        // 22.6. Skinny Bitch Monday: Ogi-Weg mit Severin -> +2.79
        { date: "2026-06-22", km: 17.98 },
        // 23.6. Ogi-Weg (Anaconda-Treppe one-way zum Einstieg, kein Loop) -> +2.79
        { date: "2026-06-23", km: 20.77 },
        // 25.6. Wägung + Lauf am selben Tag: durchbricht die 160er-Marke, Ogi-Weg (+2.79)
        { date: "2026-06-25", weightKg: 159.6, km: 23.56 },
        // 29.6. Skinny Bitch Monday: Ogi-Weg -> +2.79
        { date: "2026-06-29", km: 26.35 },
        // 30.6. Chrigu solo, Ogi-Weg -> +2.79
        { date: "2026-06-30", km: 29.14 },
        // 1.7. Chrigu solo, Anaconda-Loop -> +3.41
        { date: "2026-07-01", km: 32.55 },
        // 2.7. Wägung: trotz Strebern wieder auf 160,0 (+0.4)
        { date: "2026-07-02", weightKg: 160.0, km: 32.55 },
        // 6.7. Skinny Bitch Monday: grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-07-06", km: 35.96 },
        // 8.7. Chrigu solo, grosse Runde (Ogi + Anaconda-Loop) -> +3.41 (Header bleibt auf 6.7.)
        { date: "2026-07-08", km: 39.37 },
        // 9.7. Wägung: arschknapp wieder unter 160
        { date: "2026-07-09", weightKg: 159.8, km: 39.37 },
        // 13.7. Skinny Bitch Monday: grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-07-13", km: 42.78 },
        // 15.7. Chrigu solo, grosse Runde (Ogi + Anaconda-Loop) -> +3.41 (Header bleibt auf 13.7.)
        { date: "2026-07-15", km: 46.19 },
        // 16.7. Wägung: wieder über der Schallmauer (+0.7)
        { date: "2026-07-16", weightKg: 160.5, km: 46.19 },
        // 20.7. Skinny Bitch Monday: volle Hütte, grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-07-20", km: 49.60 },
        // 23.7. Wägung: wieder unter der Schallmauer, Bestwert seit Start
        { date: "2026-07-23", weightKg: 159.5, km: 49.60 },
        // 27.7. Skinny Bitch Monday: Trail mit Anaconda-Loop -> +3.41
        { date: "2026-07-27", km: 53.01 },
        // 29.7. Chrigu solo, Ogi-Weg -> +2.79
        { date: "2026-07-29", km: 55.80 },
        // 30.7. Wägung: Bestwert seit Start
        { date: "2026-07-30", weightKg: 158.9, km: 55.80 },
        // 3.8. Skinny Bitch Monday: grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-08-03", km: 59.21 },
        // 6.8. Wägung: ein Päckli Aufschnitt weniger (-0.1)
        { date: "2026-08-06", weightKg: 158.8, km: 59.21 },
        // 10.8. Skinny Bitch Monday: grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-08-10", km: 62.62 },
        // 13.8. Wägung: Bestwert seit Start (-0.3)
        { date: "2026-08-13", weightKg: 158.5, km: 62.62 },
        // 17.8. Skinny Bitch Monday: grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-08-17", km: 66.03 },
        // 20.8. Wägung: ein ganzes Kilo weg, Bestwert (-1.0)
        { date: "2026-08-20", weightKg: 157.5, km: 66.03 },
        // 24.8. Skinny Bitch Monday: grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-08-24", km: 69.44 },
        // 27.8. Wägung: -1.6, grösster Wochensprung, Bestwert
        { date: "2026-08-27", weightKg: 155.9, km: 69.44 },
        // 31.8. Skinny Bitch Monday: grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-08-31", km: 72.85 },
        // 3.9. Wägung (verpennt nachgereicht): +0.9 — Apéro-Häppchen
        { date: "2026-09-03", weightKg: 156.8, km: 72.85 },
        // 7.9. Chrigu solo, grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-09-07", km: 76.26 },
        // 10.9. Wägung: zweiter Rückschlag in Folge (+0.2)
        { date: "2026-09-10", weightKg: 157.0, km: 76.26 },
        // 14.9. mit Los Kropfos, verkehrter Anaconda-Loop -> +3.41
        { date: "2026-09-14", km: 79.67 },
        // 17.9. Wägung: Trendwende (−0.7)
        { date: "2026-09-17", weightKg: 156.3, km: 79.67 },
        // 21.9. Ogi-Weg inkl. Anaconda-Loop -> +3.41 (Jahrgang 83 in km erreicht)
        { date: "2026-09-21", km: 83.08 },
        // 24.9. Wägung: neuer Bestwert trotz Fondueplausch (−0.5)
        { date: "2026-09-24", weightKg: 155.8, km: 83.08 },
        // 28.9. Ogi-Weg inkl. Anaconda-Loop -> +3.41
        { date: "2026-09-28", km: 86.49 },
        // 1.10. Wägung: Zehn-Kilo-Marke geknackt (−0.7)
        { date: "2026-10-01", weightKg: 155.1, km: 86.49 },
        // 12.10. Gusti zügeln Bergblick -> Beret (GPX 4.01 km, 315 hm abwärts) -> +4.01
        { date: "2026-10-12", km: 90.50 },
        // 15.10. Wägung nach Italien-Urlaub (+3.2)
        { date: "2026-10-15", weightKg: 158.3, km: 90.50 },
        // 19.10. Ogi-Weg inkl. Anaconda-Loop (Chrigu, Severin, Lars) -> +3.41
        { date: "2026-10-19", km: 93.91 },
        // 22.10. Wägung: Jo-Jo (−3.0), zehn Kilo wieder beisammen
        { date: "2026-10-22", weightKg: 155.3, km: 93.91 },
        { date: "2026-10-29", weightKg: 156.0, km: 93.91 },
        { date: "2026-11-05", weightKg: 153.6, km: 93.91 },
        { date: "2026-11-09", km: 97.32 },
        { date: "2026-11-12", weightKg: 153.7, km: 97.32 },
        { date: "2026-11-16", km: 101.34 },
        { date: "2026-11-19", weightKg: 155.4, km: 101.34 },
        { date: "2026-11-23", km: 105.36 },
        { date: "2026-11-26", weightKg: 153.5, km: 105.36 },
        { date: "2026-11-30", km: 109.38 },
        { date: "2026-12-03", weightKg: 152.5, km: 109.38 },
        { date: "2026-12-07", km: 113.40 },
        { date: "2026-12-10", weightKg: 153.1, km: 113.40 },
        { date: "2026-12-17", weightKg: 152.0, km: 113.40 },
        { date: "2026-12-21", km: 117.42 }
      ]
    },
    {
      id: "severin",
      photo: "assets/severin.jpg",
      name: "Severin",
      nick: "Rocket-Man",
      role: "trainee",
      weightTrend: "down",
      heightCm: 185,
      birthYear: 1998,
      bio: "Wird Rocket-Man genannt ohne Grund. Streift wie Balu durch den Dschungel, ist nicht aus dem Tritt zu bringen und seine Augenfarbe – hat noch kein Mensch gesehen.",
      history: [
        // 1,5 Runden am 1.6. -> 2.79 × 1.5 = 4.18 km
        { date: "2026-06-01", weightKg: 149.0, km: 4.18 },
        { date: "2026-06-04", weightKg: 148.5, km: 4.18 },
        // 9.6. Ogi + Anaconda-Loop (+3.41 km)
        { date: "2026-06-09", km: 7.59 },
        { date: "2026-06-11", weightKg: 148.5, km: 7.59 },
        // 15.6. nur Ogi-Weg -> +2.79
        { date: "2026-06-15", km: 10.38 },
        // 18.6. Wägung (kein Lauf -> km gleich)
        { date: "2026-06-18", weightKg: 147.5, km: 10.38 },
        // 22.6. Skinny Bitch Monday: Ogi-Weg mit Chrigu -> +2.79
        { date: "2026-06-22", km: 13.17 },
        // 23.6. Ogi-Weg -> +2.79
        { date: "2026-06-23", km: 15.96 },
        // 25.6. Wägung
        { date: "2026-06-25", weightKg: 147.3, km: 15.96 },
        // 29.6. Ogi-Weg -> +2.79
        { date: "2026-06-29", km: 18.75 },
        // 2.7. Wägung
        { date: "2026-07-02", weightKg: 147.2, km: 18.75 },
        // 6.7. grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-07-06", km: 22.16 },
        // 9.7. Wägung: +0.3 — die Ferien-Ausrede zieht Speck an
        { date: "2026-07-09", weightKg: 147.5, km: 22.16 },
        // 13.7. grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-07-13", km: 25.57 },
        // 16.7. Wägung: nochmals +0.1
        { date: "2026-07-16", weightKg: 147.6, km: 25.57 },
        // 20.7. grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-07-20", km: 28.98 },
        // 23.7. Wägung: aufs Gramm wie letzte Woche
        { date: "2026-07-23", weightKg: 147.6, km: 28.98 },
        // 27.7. ordinäre Runde (bei Kräften bleiben für München) -> +2.79
        { date: "2026-07-27", km: 31.77 },
        // 30.7. Wägung: +0.3 — der McRib hat zugeschlagen
        { date: "2026-07-30", weightKg: 147.9, km: 31.77 },
        // 3.8. grosse Runde inkl. Anaconda-Loop -> +3.41 (Doppel-Loop unbestätigt, nicht gewertet)
        { date: "2026-08-03", km: 35.18 },
        // 6.8. Wägung: der Stoiker, dritte Woche fast dieselbe Zahl
        { date: "2026-08-06", weightKg: 147.9, km: 35.18 },
        // 10.8. grosse Runde inkl. Anaconda-Loop -> +3.41 (Vorhut bis zur Streckenhälfte)
        { date: "2026-08-10", km: 38.59 },
        // 13.8. Wägung: der Sticker ist offiziell entfernt (-0.1)
        { date: "2026-08-13", weightKg: 147.8, km: 38.59 },
        // 17.8. grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-08-17", km: 42.00 },
        // 20.8. Wägung: bester Wochenwert seit die Waage stickerfrei ist (-0.5)
        { date: "2026-08-20", weightKg: 147.3, km: 42.00 },
        // 24.8. grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-08-24", km: 45.41 },
        // 27.8. Wägung: -0.8, erstmals unter der 147er-Linie
        { date: "2026-08-27", weightKg: 146.5, km: 45.41 },
        // 31.8. grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-08-31", km: 48.82 },
        // 3.9. Wägung (verpennt nachgereicht): hält die Linie aufs Gramm
        { date: "2026-09-03", weightKg: 146.5, km: 48.82 },
        // 10.9. Wägung: unbeirrbar wie ein Findling
        { date: "2026-09-10", weightKg: 146.5, km: 48.82 },
        // 14.9. mit Los Kropfos, verkehrter Anaconda-Loop -> +3.41
        { date: "2026-09-14", km: 52.23 },
        // 17.9. Wägung: der Findling bewegt sich — falsche Richtung (+0.3)
        { date: "2026-09-17", weightKg: 146.8, km: 52.23 },
        // 21.9. Ogi-Weg inkl. Anaconda-Loop -> +3.41
        { date: "2026-09-21", km: 55.64 },
        // 24.9. Wägung: trotz Fondue wieder runter (−0.3)
        { date: "2026-09-24", weightKg: 146.5, km: 55.64 },
        // 28.9. Ogi-Weg inkl. Anaconda-Loop -> +3.41
        { date: "2026-09-28", km: 59.05 },
        // 1.10. Wägung: pfundig (+0.5)
        { date: "2026-10-01", weightKg: 147.0, km: 59.05 },
        // 12.10. Gusti zügeln Bergblick -> Beret (GPX 4.01 km, 315 hm abwärts) -> +4.01
        { date: "2026-10-12", km: 63.06 },
        // 15.10. Wägung: hält die 147,0
        { date: "2026-10-15", weightKg: 147.0, km: 63.06 },
        // 19.10. Ogi-Weg inkl. Anaconda-Loop (Chrigu, Severin, Lars) -> +3.41
        { date: "2026-10-19", km: 66.47 },
        // 22.10. Wägung: neuer Bestwert (−0.7)
        { date: "2026-10-22", weightKg: 146.3, km: 66.47 },
        { date: "2026-10-29", weightKg: 146.0, km: 66.47 },
        { date: "2026-11-05", weightKg: 146.0, km: 66.47 },
        { date: "2026-11-12", weightKg: 145.5, km: 66.47 },
        { date: "2026-11-15", km: 69.88 },
        { date: "2026-11-19", weightKg: 145.9, km: 69.88 },
        { date: "2026-11-23", km: 73.90 },
        { date: "2026-11-26", weightKg: 145.7, km: 73.90 },
        { date: "2026-12-03", weightKg: 146.5, km: 73.90 },
        { date: "2026-12-10", weightKg: 145.7, km: 73.90 },
        { date: "2026-12-17", weightKg: 145.8, km: 73.90 }
      ]
    },

    /* ----- DIE COACHES ----- */
    {
      id: "lars",
      photo: "assets/lars.jpg",
      name: "Lars",
      nick: "Mr. Sexybless",
      role: "coach",
      weightTrend: "up",   // erbt jetzt auch Kilos von Chrigu & Severin
      heightCm: 176,
      birthYear: 1999,
      bio: "Zweitletzter Sohn eines Bergbauern. Hat das Formhalten im steilen Gelände gelernt, lang bevor es Fitness-Apps gab. Allseits begehrt, selten zu fassen.",
      history: [
        { date: "2026-06-01", weightKg: 84.5, km: 2.79 },
        { date: "2026-06-04", weightKg: 84.1, km: 2.79 },
        // 9.6. Ogi + Anaconda-Loop (+3.41 km)
        { date: "2026-06-09", km: 6.20 },
        { date: "2026-06-11", weightKg: 83.7, km: 6.20 },
        // 18.6. Wägung: tritt weiter auf der Stelle (erbt nichts)
        { date: "2026-06-18", weightKg: 83.7, km: 6.20 },
        // 23.6. erster Lauf seit dem 9.6. (Montag immer Theater) -> +2.79
        { date: "2026-06-23", km: 8.99 },
        // 25.6. Wägung: schrumpft weiter (Erben misslingt)
        { date: "2026-06-25", weightKg: 83.5, km: 8.99 },
        // 29.6. Ogi-Weg -> +2.79
        { date: "2026-06-29", km: 11.78 },
        // 2.7. Wägung
        { date: "2026-07-02", weightKg: 83.4, km: 11.78 },
        // 9.7. Wägung: erstes Halbmödeli geerbt (+0.1)
        { date: "2026-07-09", weightKg: 83.5, km: 11.78 },
        // 16.7. Wägung: erbt im Rückwärtsgang (-0.7), neuer Tiefststand
        { date: "2026-07-16", weightKg: 82.8, km: 11.78 },
        // 20.7. grosse Runde inkl. Anaconda-Loop -> +3.41
        { date: "2026-07-20", km: 15.19 },
        // 23.7. Wägung: verdunstet weiter (-0.4)
        { date: "2026-07-23", weightKg: 82.4, km: 15.19 },
        // 30.7. Wägung: verdunstet weiter (-0.2)
        { date: "2026-07-30", weightKg: 82.2, km: 15.19 },
        // 6.8. Wägung: hält das Gewicht (Theater verbrennt keine Kalorien)
        { date: "2026-08-06", weightKg: 82.2, km: 15.19 },
        // 13.8. Wägung: erbt eine prave Blutwurst (+0.3)
        { date: "2026-08-13", weightKg: 82.5, km: 15.19 },
        // 20.8. Wägung: hält das Erbe (±0)
        { date: "2026-08-20", weightKg: 82.5, km: 15.19 },
        // 12.10. Gusti zügeln Bergblick -> Beret (GPX 4.01 km, 315 hm abwärts) -> +4.01
        { date: "2026-10-12", km: 19.20 },
        // 15.10. erste Wägung seit 20.8. (−0.2, Erben misslingt)
        { date: "2026-10-15", weightKg: 82.3, km: 19.20 },
        // 19.10. Ogi-Weg inkl. Anaconda-Loop (Chrigu, Severin, Lars) -> +3.41
        { date: "2026-10-19", km: 22.61 },
        // 22.10. Wägung: Erben misslingt (−0.2)
        { date: "2026-10-22", weightKg: 82.1, km: 22.61 },
        { date: "2026-10-29", weightKg: 82.0, km: 22.61 },
        { date: "2026-11-05", weightKg: 82.0, km: 22.61 },
        { date: "2026-11-12", weightKg: 81.8, km: 22.61 },
        { date: "2026-11-19", weightKg: 82.1, km: 22.61 },
        { date: "2026-11-26", weightKg: 82.5, km: 22.61 }
      ]
    },
    /* ----- MISSED IN ACTION seit 20.7.2026 (Nachruf im Logbuch) -----
       memorial: true = Gedenk-Karte: erscheint in der Crew (s/w, Badge "Vermisst",
       Bilanz eingefroren), zählt aber NICHT in Kurven/Hall of Shame/Legende.
       Kommt Mika zurück: memorial entfernen, history normal weiterführen. */
    {
      id: "mika",
      photo: "assets/mika.jpg",
      name: "Mika",
      nick: "Mother²-Mikl",
      role: "coach",
      weightTrend: "up",
      heightCm: 182,
      birthYear: 1997,
      estimated: true,
      memorial: true,
      bio: "Boltigens berüchtigtster Bruder. Erbt die Kilos der anderen, statt selber welche zu lassen — und hat endlich ein Zweithobby. Beim Auftakt fehlte er; die Kilometer holt er nach.",
      history: [
        { date: "2026-06-01", weightKg: 81.0, km: 0 },
        { date: "2026-06-04", weightKg: 81.2, km: 0 },
        { date: "2026-06-09", km: 3.41 },
        { date: "2026-06-11", weightKg: 81.2, km: 3.41 },
        { date: "2026-06-18", weightKg: 81.2, km: 3.41 },
        { date: "2026-06-25", weightKg: 81.2, km: 3.41 },
        { date: "2026-07-02", weightKg: 81.2, km: 3.41 },
        { date: "2026-07-09", weightKg: 81.2, km: 3.41 },
        { date: "2026-07-16", weightKg: 81.2, km: 3.41 }
      ]
    }

  ],

  // ===== LOGBUCH ===== neuester Eintrag erscheint auf der Seite zuoberst.
  // typ: "lauf" (Montag) | "waage" (Donnerstag). text = dein Kommentar.
  log: [
    {
      date: "2026-06-01",
      typ: "lauf",
      title: "Auftakt am Ogi-Weg",
      text: "Auftakt. Erste Runde Ogi-Weg. Severin legt gleich anderthalb Runden vor - dieses Tier! Coach Lars kennt keine Gnade, lässt die Dicken hinter sich und kümmert sich nebenbei um den Weg-Unterhalt. Zudem missbraucht er seine Hinterherläufer zur statischen Kontrolle der Brüggleni. Sie halten dem Gewicht stand (zumindest besser als die Kniescheiben der Herzbuben). Mika fehlt natürlich, die Kilometer bleibt er schuldig (in Flüssigeinheiten). Startgewichte sind im Kasten, die Waage weint bittere Tränen."
    },
    {
      date: "2026-06-04",
      typ: "waage",
      title: "Erste Wägung, erste Wahrheit",
      text: "Erste Wägung, erste Wahrheit. Chrigu lässt 1,2 Kilo im Tal. Severin ein halbes. Lars meldet 84.1, frisch nach dem Stuhlgang gemessen. Und Mika? Erbt brav: +0,2. Wobei er sein Gewicht nur schätzen kann. Er hat noch keine Waage. Es läuft. Im wahrsten Sinn noch nicht, aber es läuft."
    },
    {
      date: "2026-06-08",
      typ: "lauf",
      title: "El Gordo solo im Anaconda-Loop",
      text: "War ja klar. Nach einem guten Start, knallte die Unverbindlichkeit der Generation Z bereits voll rein. Rocket-Man musste in die Feuerwehr, obschon nichts brannte. Lars musste zur Theaterprobe, obschon sein ganzes Leben bereits ein verdammtes Theater ist. Mikl war irritiert ab der Unstetigkeit und vertagte das Training auf Dienstag.\n\nSo stand die pummelige Waldfee ganz allein in der Schinti als es anfing zu Nieseln. Da Fett wasserabweisend und der Kessel bereits eingefeuert war, begab sich El Loco-Gordo heute alleine auf den Pfad der Pein. Vielleicht auch besser so. Dann blieb genug Zeit um sich den Unterhaltsarbeiten von Coach Lars zu widmen. Wie zu erwarten war sein Tagwerk mangelhaft. Überall Bäume auf der Strecke und das Sägemehl hat man auch einfach liegen lassen (pfui, und das im Wald!). Der eigentliche Upfuck kam aber später.\n\nDer Dickste entschied sich nämlich zu Strebern, um das KM-Defizit auf Severin zu verringern und hat dazu eine Side-Quest freigeschaltet. Auf dem Rückweg bog er dazu auf den kaum belaufenen Helsana-Trails im Volksmund auch Anaconda-Loop genannt, ab. Hier sind die Schlangen XXL, alles ist überwuchert wie am Amazonas und es geht vorerst pfyffegredi der Simme entlang. Das hier eine Bestie sein Unwesen treibt ist unbestritten. Bereits nach ein paar Schritten stolperte der Plattfuss über eine verhützte Krähe, ein paar Meter weiter lag eine tote Maus auf der Piste. Schlechtes Omen und zwar zurecht. Denn es folgte noch der steile Treppen-Aufstieg zurück auf den Hauptpfad oben in der Todeszone. Die Luft scheint wahrlich dünn, wenn man dort oben ankommst. Gordo verfluchte Brügger's Max, der der Helsana damals half, diesen Weg im Namen der Volksgesundheit in den Waldboden zu Pickeln. Das fühlte sich nicht gesund, sondern nach dem 1. Herzinfarkt an. Das mag für 60kg MOB-Lokführer gehen, aber nicht wenn du 160kg Büro-Polster den Stutz hochschieben musst. Ein leichtes Opfer für eine 5-Meter-Anaconda. Aber sie liess sich heute nicht blicken. Hatte bestimmt bereits einen magersüchtigen Ultraläufer verzehrt. Die Proteinriegel in deren Rucksack halten schliesslich auch ein paar Tage satt.",
      photoDir: "assets/runs/2026-06-08",
      photos: [
        { file: "baum-auf-strecke-1", caption: "Baum auf der Strecke — Coach Lars' Tagwerk, mangelhaft." },
        { file: "baum-auf-strecke-2", caption: "Und gleich der nächste Baum." },
        { file: "saegemehl", caption: "Sägemehl, einfach liegen gelassen. Pfui, und das im Wald!" },
        { file: "die-idylle-truegt", caption: "Die Idylle trügt: pfyffegredi der Simme entlang, überwuchert wie am Amazonas." },
        { file: "tote-kraehe", caption: "Verhützte Krähe. Schlechtes Omen — und zwar zurecht." },
        { file: "tote-maus", caption: "Tote Maus auf der Piste. Omen Nummer zwei." },
        { file: "treppenaufstieg", caption: "Der steile Treppen-Aufstieg in die Todeszone." },
        { file: "red-bull-meldet-euch", caption: "Red Bull, meldet euch!" }
      ]
    },
    {
      date: "2026-06-09",
      typ: "lauf",
      title: "Die Crüe komplett — Mikls Debüt",
      text: "Skinny Bitch Tuesday: Mikl war das erste Mal dabei und erschien im olympischen Trainingsjäggli, das er in Bormio beim Jassen gewonnen hat - wenn's was nützt. Lars „die Lücke“ Klossner — die Zahnlücke versucht er auf dem Foto zu vereiteln — kassierte von Fat Chris eine Abreibung für die Unterhaltsbüetz von gestern: Bäume quer über der Strecke, das Sägemehl einfach liegen gelassen. Diesmal behob er die Mängel im Vorbeigang, notabene ausserhalb der Arbeitszeit (Vorschlag zur Ehrung verdienter Gemeindebürger ist raus).\n\nEingeschüchtert vom Gepruste des Ältesten fassten die Coaches einen Plan: den Defibrillator vor dem Volg klauen und auf halber Strecke beim Bänkli montieren. In der Bahnhofstrasse braucht's ihn eh nicht — der offenen Feierabend-Szene dort fehlt nichts ausser Stühle und ein Stammtisch.\n\nAbschnitt des Tages: die „Riviera“, vom Dicken angepriesen, als plane er ein Trump-Resort. In Wahrheit sind's rund 50 Meter direkt an der Simme — ideal zum Fische füttern oder karisieren.\n\nSportlich teilte sich Rocket-Man die Kräfte ein und überrollte Gordo nach Punkten. Der war so unendlich blöd, den anderen ausgerechnet den Anaconda-Loop als Extra anzudrehen — den Friedhof der Kuscheltiere, den er tags zuvor schon solo gemacht hatte. Nach dieser Tortur hätte das 3,5-Tönnerli einen Regenerationstag verdient gehabt; prompt ging ihm im steilen Treppen-Aufstieg zurück in die Todeszone die Puste aus. Er jammerte, die wässerigen Beine seien viel zu schwer. Mikl bemerkte, das seien auch Ueli Stecks letzte Worte gewesen — und die einzige Todeszone sei das Viszeralfett zwischen den Innereien des adipösen Lappens.\n\nDafür wusste der Ernährungsberater, was das Duo-Herzinfarkt nach dem Drill braucht: 8 Dosen White Claw Hard Seltzer auf seinen Nacken. Damit wäre der Gesöff-Partner aufgeboten (ruft an, wir brauchen euch). Low-Carb-Alkohol ist das Einzige, was er uns noch durchgehen lässt — Bier hat uns schliesslich dick gemacht. Und Cheeseburger. Verdammte Cheeseburger. Am Donnerstag sagt die Waage, ob's ein Fehler war. Möge uns Ronald MaDonald beistehen.",
      photoDir: "assets/runs/2026-06-09",
      photos: [
        { file: "die-cruee-komplett", caption: "Die Crüe — ausnahmsweise komplett." },
        { file: "white-claw-ruft-uns-an", caption: "White Claw, ruft uns an!" }
      ]
    },
    {
      date: "2026-06-11",
      typ: "waage",
      title: "Der Donnerstag verrät alles",
      text: "Donnerstag und die Waage kennt keine Gnade. Er der vorgestern noch White Claw proklamiert hat, legt prompt 600 Gramm zu: 164,7. Wir sagten ja, der Donnerstag verrät alles. Bald müssen wir ihn zur Viehwaage am Bahnhof fahren. Severin hält stoisch sein Gewicht (148,5), Rocket-Man im Standby. Lars scheitert derweil weiter am Erben — 83,7, schon wieder leichter; wer so hager bleibt, hat die Skinny-Bitch-Physik nicht begriffen. Und Mika? Schätzt sich unverändert, eine Waage hat er immer noch keine. In Kilo Veritas — sofern man eine besitzt."
    },
    {
      date: "2026-06-15",
      typ: "lauf",
      title: "Zwei Brummer ohne Aufsicht",
      text: "Mika hatte Geburtstag, Lars ging mal wieder mit seiner Theatergruppe fremd — dort gibt er offenbar den grossen Richard Gere und ist allseits begehrt. So zottelten die zwei Brummer wie Baby-Elefanten, ausgesetzt in der Savanne, ganz allein los.\n\nDiesmal gab's nur den ordinären Ogi-Weg, auf den Anaconda-Loop wurde grosszügig verzichtet — wenn sie schon mal nicht unter Aufsicht stehen, wählt man den leichtesten Weg. Kurz und schmerzlos. Wobei der Alte ab Camp IV wieder ziemlich zu Pfeiffen anfing. Die Todeszone fängt bei ihm halt schon auf 855 Metern an. Je +2,8 km im Sack, die Coaches schulden uns einen Snack.\n\nGenau wie die Klatschtanten der Boltig-Metzg, die immer noch kein Protein kredenzt haben. Hans jun. Kronprinz von Längacker scheint im Verwursten von Informationen schneller zu sein als im Liefern. Er schiebt den Link-Leak der Skinny-Bitches auf seinen ehemaligen Lebenspartner (Coach) Lars, welcher sich nach 3 Jahren im Simmenegger-Exil getrennt hat und mit einer Katholikin in die Oberbäuert durchgebrannt ist. Im Rosenkrieg weiss man nie auf welcher Seite der Wahrheit man steht. Janu, so müssen die Chubby-Buddies sich ihr Eiweiss weiterhin mit gestohlenen Eiern aus der Nachbarschaft besorgen oder in die Prostitution zwingen lassen. Aber das kommt schon wieder gut. Ganz gemäss dem alten Sprichwort: „Wenn zwei sich streiten, freut sich der Dicke“"
    },
    {
      date: "2026-06-17",
      typ: "lauf",
      title: "Cheat-Day rückwärts",
      text: "Halt, heute ist doch Mittwoch!? Stimmt, verdammt — was soll der Scheiss? Der egoistische Fetteran hatte heute Cheat-Day. Unter Skinny Bitches bedeutet das genau das Gegenteil: Er hievte seinen Kadaver alleine durch den Wald, um sich einen Vorteil zu verschaffen. Sollte man auch, wenn man Fettreserven für 3 Jahre mit sich rumträgt.\n\nDer unterernährte Coach Mikl hat diese Woche zudem eine strenge Low-Carb-Diät mit Proteinen aus Eierlikör und Baileys angeordnet. Wir werden bald wissen, ob sich das in Kilo auszahlt."
    },
    {
      date: "2026-06-18",
      typ: "waage",
      title: "20 Mödeli Anke leichter",
      text: "Heute waren die Bitches nervös, man musste die Waagzahlen förmlich aus ihnen rauspressen. Mikls Gewicht bleibt weiterhin ein Mysterium und deshalb wie letzte Woche. Auch Mr. Sexybless tritt auf der Stelle. Die Fülligen wittern Betrug noch besser als Frittieröl. Entweder sind die beiden leichter als ein 3. Klässler oder haben Angst, das schmutzige Erbe anzutreten.\n\nDafür verlieren unsere Moppel gemeinsam soviel Gewicht, wie rund 20 Mödeli Anke (20x250g). Chrigus Schleichlauf zahlt prompt aufs Konto ein: 160,8 Kilo, satte 3,9 weg in 7 Tagen. Severin hält stoisch mit und schmeisst ein weiteres Kilo raus (147,5).\n\nDes Hausfrauenschwarms eiweissreiche Schnaps-Offensive scheint voll aufzugehen. Darauf erstmal einen Eierlikör. Proust!"
    },
    {
      date: "2026-06-23",
      typ: "lauf",
      title: "Wurst-Tuesday",
      text: "Endlich wieder fast vollzählig: Mr. Sexybless hat Montag gecancelt (huerä Theater!). Also wurde die Tortur scho ummi auf Dienstag verschoben. Mika ghostet uns seit letzter Woche. Coach Lars liess sich dafür nicht lumpen: Er brachte Protein-Riegel mit, die mehr Kalorien als ein Big Mac haben (was soll der Scheiss?). Statt den Anaconda-Stich wie letztes Mal hinten als Extra-Loop dranzuhängen, jagte er uns die steile Treppe diesmal one-way gleich zum Einstieg hoch — von der ersten Minute an die Folter. Angeblich sei dort letzte Woche noch ein Adipöser auf der Strecke geblieben, von der Bestie geholt. Aber nicht heute. Die Festen pfiffen wie zwei Murmel den Stutz hoch in Sicherheit.\n\nDas echte Drama folgte wie immer an derselben Stelle, und die Affenhitze fordert ihren Tribut. Der junge Schwere gerät schon auf dem Hinweg in Rücklage. Gordo wähnt sich im Vorteil — er teile bloss die Kraft ein, um oben in der Todeszone zum Überholen anzusetzen. Doch es kommt anders: Severin fällt zurück, klönt, dass er ins Schwitzen gerät, und überhaupt habe er doch eigentlich Ferien. Es gibt verrückte Leute die frei nehmen ausschliesslich dafür, um Sport zu treiben. Etwas was die zwei All-Inklusive-Riesenbabys nicht verstehen können.\n\nZurück in der Schinti dann die Überraschung. Nach einem kleinen Standort-Missverständnis findet uns der Boltig-Metzger an der Brücke und überreicht den Schlampen wie ein Money-Girl einen exklusiven Cervelat-Koffer. Damit badet er die Wettschulden seiner Mitwurster aus. Der Protein-Engpass ist vom Tisch, unser erster Sponsor hielt Wort. Merci vielmal! Wir sind auf dem Weg ins Tal der Dünnen mit Hilfe von etwas, das mit viel Liebe in einen Darm gepresst wurde.",
      photoDir: "assets/runs/2026-06-23",
      photos: [
        { file: "wurst-on-the-rocks", caption: "Wurst on the rocks. Sponsor Urs Wittwer flankiert von den zarten Fichten." }
      ]
    },
    {
      date: "2026-06-25",
      typ: "waage",
      title: "Die Wurst-Kur wirkt",
      text: "Gordo durchbricht die Schallmauer und steht bei 159,6 — minus 1,2 in 7 Tagen, minus 5,7 seit Start. Sevl zottelt brav mit (147,3). Lars erbt weiterhin nichts und schrumpft sogar auf 83,5. Er sagt, er habe die Zehennägel wiedermal geschnitten. Mikl bleibt das Phantom ohne Waage und ohne Rückmeldung. Wir glauben, er will nicht mehr mit den dicken Kindern spielen. Doch wir geben ihn noch nicht auf."
    },
    {
      date: "2026-06-29",
      typ: "lauf",
      title: "Feindkontakt mit der Anaconda",
      text: "Trotz Gewitterwarnung zogen wir los — aber versetzt. Coach Lars verkündete um 19:00, seine Landi-Wetter-App orakle ab 20:00 Regen. Chrigu hingegen mästete sich um diese Zeit noch und kam erst später auf den Track. Man traf sich auf halber Strecke und klatschte im Vorbeilaufen ab — so wie Volleyballspielerinnen das halt so tun. Und Mika? Bleibt unser Sorgenkind, hängt nur noch mit der offenen Feierabendszene rum. Er will einfach nicht feisser werden. Aber wir geben ihn noch nicht auf.\n\nDann, zum ersten Mal: Feindkontakt mit der Anaconda! Das Biest hatte es auf den schmalen Coach abgesehen und wollte ihn in einem Happen verschlingen. Doch das Schlangenvieh hat die Rechnung ohne Rocket-Man gemacht. Er stellte sich dem eingeschleppten Untier, kämpfte verbissen und schimpfte, dass er es häuten und sich daraus ein Meerjungfrauenkostüm basteln werde. Die Anaconda — auf dem Helsana-Trail bisher nur leichte Kost (magere Jogger) gewohnt und noch nie einem entschlossenen Dicken begegnet — zog nach heftigem Kampf niedergeschlagen in den Dschungel zurück.\n\nSeverin ist der lebende Beweis: Superhelden müssen nicht fliegen können, um anderen zu helfen. Zur Verteidigung reicht es, einfach mehr Appetit als der Angreifer zu haben.",
      photoDir: "assets/runs/2026-06-29",
      photos: [
        { file: "rocketman-vs-anaconda", caption: "Rocketman kämpft entschlossen gegen die Anaconda, die seinen kümmerlichen Freund Coach Lars verspeisen wollte." },
        { file: "stinkefinger-fuers-biest", caption: "Rocketman zeigt dem Biest den Stinkefinger." }
      ]
    },
    {
      date: "2026-07-02",
      typ: "waage",
      title: "Der Mähdrescher isst zurück",
      text: "Waagtag, und diesmal beisst die Wahrheit wieder zu. Gordo der plütterige Streber — 3 statt 1 mal Ogi-Weg, gestern sogar mit Anaconda-Loop, alles reingesteckt —, doch die Waage zeigt 160,0: plus 0,4. Der menschliche Mähdrescher hat nebst der Lauferei auch die Fress- und Sauferei nicht vernachlässigt. Rocket-Man und Sexybless tun derweil, was sie am besten können: fast nichts (147,2 und 83,4, je minus 0,1). Und Mikl? Du weisst schon."
    },
    {
      date: "2026-07-06",
      typ: "lauf",
      title: "Fans, Rindler, schwere- und Reichen-Jungs",
      text: "Lauftag, und diesmal mit reichlich Publikum: Ein Skinny-Bitch-Fangirl (Name der Redaktion bekannt) dackelte den Babyelefanten hinterher. Die Klossnerei hingegen enttäuschten auf ganzer Linie und blieben beide fern — Lars wie Mika. Die Wichsos wollen uns platzen sehen oder wehrlos den Weight Watchers überlassen. Man wollte sich vor dem Fan nicht die Blösse geben und wählte extra die grosse Runde inklusive Anaconda-Loop und 3-fachem Tubeli-Chehr. Es dampfte noch ordentlich im warmen Wald. Der Alt-Ranzige dampfte am meisten.\n\nKurz vor dem Ziel noch mehr Aufmerksamkeit: Rindlispigger und die Reichen-Jungs mähten die Wiese entlang des Wegs hinauf in die Todeszone und meinten, der pflätschnasse Dicke war wohl eher in der Simme baden gegangen statt zu stampfen. Mulaffe, die konnten sich ja auch vom Motormäher bergauf ziehen lassen. Wenn diese Teile erstmal im Mainstream ankommen, werden alle E-Bike-Senioren damit künftig auch die Wanderwege verstopfen und sich im Longevity-Wahn mit 95-jährig noch auf die Mittagsfluh hinterherschleifen lassen.\n\nDie Wurstfeen waren aber heute auch im Namen der Gehweg-Sicherheit unterwegs. Dabei haben sie verschiedene Hochrisiko-Passagen ausgemacht, wo der abwesende Coach und Wegmeister Lars nachbessern muss. Es gibt diverse vermeidbare Stolperfallen auf dem Skinny-Bitch-Trail, die einfach zu entschärfen wären. Schliesslich wäre ein Sturz bei diesem Kaliber fatal und unsere beiden Topmoppel unfähig, auch nur 3m zum Kühlschrank an Krücken zu gehen.\n\nMan erzählt sich im Tal, ein Oberschenkelhalsbruch sei der Anfang vom Ende — der direkte Zubringer ins Altersheim. Wobei diese Akku-Velos wohl auch ihren Teil dazu beitragen. Wir bleiben wohl besser bei der Tschalpperei."
    },
    {
      date: "2026-07-09",
      typ: "waage",
      title: "Lars erbt sein 1. Halbmödeli!",
      text: "Die Wägungen kamen pünktlich. Der Protokollant hat's verpennt — die Zahlen sind trotzdem schonungslos. El Gordo drückt sich mit 159,8 nur arschknapp unter die Schallmauer: minus 0,2. Bei dem Laufpensum eher ein Almosen der Physik als eine Leistung, aber wir nehmen's so.\n\nRocket-Man dagegen legt 0,3 drauf (147,5) — die Ferien-Ausrede zieht langsam Speck an. Und dann das Wunder von Boltigen: Lars erbt tatsächlich! Plus 0,1 auf 83,5. Nach fünf Wochen Abmagern endlich hundert Gramm in die richtige Richtung — vermutlich sind es nur die langen Zehennägel, aber nu. Mikl? Schätzungsweise unverändert. Wie alles an ihm zurzeit."
    },
    {
      date: "2026-07-13",
      typ: "lauf",
      title: "Nächste Runde ohne Oberbäuerter-Beteiligung",
      text: "Skinny Bitch Monday ist nicht die Fussball-WM: Bei uns gelten dieselben Regeln für alle, es gibt kein VAR und egal wie mächtig die Person ist die dich anruft um eine Gefälligkeit von dir zu fordern - du sagst ab und läufst mit. Der polyvalente Coach Lars sah das anders und ging seinem grossen Bruder \"Hombre\" beim Heuen helfen. Obschon es seit Tagen schön ist, das Gras kaum höher ist als vor 2 Wochen und es scheiss Heu bei Knutti's Jürg in der Landi in handlichen 2kg-Ballen zu kaufen gibt. Der andere Oberbäuerter Mother²-Mikl ghostet uns auch weiterhin. Wir hoffen, es geht ihm gut und er besiegt seine Essstörung. Irgendwann.\n\nDer skandalöse Montag geht weiter: Unser Parkplatz — besetzt! Ein Camper aus der Grande Nation (die, welche Schnecken fressen). Offenbar hat sich die Schinti in der instagram-geschwängerten Van-Life-Community rumgesprochen. An Bord nicht nur ein Hund, sondern auch eine Katze. Da kannst du gleich die Schwiegermutter mit in den Bus nehmen — die ist auch stubenrein, mit dem Unterschied, dass man Schwiegertiger das Kistchen nicht neu einstreuen muss.\n\nGelaufen sind also nur die zwei Dampfwalzen, dafür die grosse Runde inklusive Anaconda-Loop und 3-fachem Tubeli-Chehr. Die Hitzewelle steht im Wald wie eine Wand — doch die pflätschnassen Speckschwarten tränkten den furztrockenen Waldboden derart mit Schweiss, dass der Kanton das Feuerverbot für Boltigen umgehend wieder aufhob. Rocket-Man feierte das standesgemäss mit einer milden Parisienne und vier Zügen in die offenen Lungenflügel. Rauchen hat schliesslich keine Kalorien und hält uns an der Simme die Brämi vom Leib. Die saugen uns seit Wochen den Lebenssaft aus den dicken Pfösten. Bei dieser Masse an überzuckertem Blut wundert das keinen."
    },
    {
      date: "2026-07-16",
      typ: "waage",
      title: "Der Coach zweifelt am Geschäftsmodell",
      text: "Wägetag, und die Waage spuckt nur schlechte Nachrichten. Gordo stemmt sich mit 160,5 wieder über die Schallmauer (+0,7) — die lange Runde vom Vortag war offenbar nur der Appetizer fürs Abendessen. Rocket-Man legt nochmals 0,1 drauf (147,6). Die Wonneproppen laufen und laufen und werden dabei schwerer — ein physikalisches Wunder, das die Wissenschaft noch beschäftigen wird.\n\nCoach Lars zieht daraus den einzig logischen Schluss und stellt die Lauferei grundsätzlich in Frage: Ob wir nicht besser mit zum Heuen gekommen wären? Der Mann hat leicht reden — er selbst ist mit 82,8 nochmals 0,7 Kilo losgeworden und erbt inzwischen im Rückwärtsgang. Bei den Skinny Bitches läuft aktuell schlicht alles in die falsche Richtung: Die Dicken werden schwerer, die Dünnen dünner. Nur Mikl bleibt als einzige Konstante und sagt dazu wie immer - nichts."
    },
    {
      // Nachruf bewusst VOR dem Lauf-Eintrag vom selben Tag: bei gleichem Datum
      // zeigt die (stabile) Sortierung den früher stehenden Eintrag zuoberst.
      date: "2026-07-20",
      typ: "nachruf",
      title: "Missed in Action: Mother²-Mikl",
      text: "Die Skinny Bitches nehmen Abschied von ihrem Gründungsmitglied Mother²-Mikl, Coach, Ernährungsberater und Boltigens berüchtigtstem Bruder. Zuletzt gesehen am 9. Juni 2026 auf dem Ogi-Weg, im olympischen Trainingsjäggli aus Bormio. Seither: Funkstille. Sieben Wägungen, kein Lebenszeichen, keine Waage — er blieb sich bis zum Schluss treu.\n\nSeine Bilanz bleibt unerreicht: 3,41 Kilometer in zwei Monaten, geschätzte 81,2 Kilo (nie verifiziert), plus 0,2 geerbte Kilo und eine selbst verordnete Low-Carb-Diät aus Eierlikör und Baileys, deren Wirkung die Wissenschaft nie überprüfen konnte. Er verblasste wie ein Hundehaufen am Simme-Port. Heute nehmen wir Abschied und ihn vom Netz. Die offene Feierabendszene vor dem Volg hat gewonnen. Boltigens Letten hat einen weiteren guten Mann verschluckt.\n\nAber: Bei den Skinny Bitches gibt es kein Vergessen, nur Vermisste. Sollte Mikl eines Montags wieder in der Schinti auftauchen, kriegt er Karte, Kurve und Schätzgewicht zurück — und eine Doppelrunde als Busse. Bis dahin: Machs gut, Mikl. Und iss auch zwischen den Geburtstagen mal was.",
      photoDir: "assets/runs/2026-07-20",
      photos: [
        { file: "mikl-nachruf", caption: "Vermisst seit 9.6.26: Mother²-Mikl. Zuletzt gesehen vor dem Volg Boltigen." }
      ]
    },
    {
      date: "2026-07-20",
      typ: "lauf",
      title: "Helium, Himalaya und Liebe",
      text: "Volle Hütte am Skinny Bitch Monday! Nebst den drei Stammkräften Gordo, Rocket-Man und Coach Sexybless liefen im Rahmen des Ferienpass Obersimmental auch Gordos Kinder mit — und als wäre das nicht genug, gesellten sich die Gebrüder «Los Kropfos» als Mitläufer dazu. Die beiden Halb-Thais waren heute auf Schnupperkurs und gelobten ihre baldige Rückkehr bei unserer Montagabend-Routine. Der Ogi-Weg hat Hochsaison, gelaufen wurde standesgemäss die grosse Runde inklusive Anaconda-Loop. Nach nun bald 100 gemeinsamen Kilometer, werden die ersten \"Strassenschäden\" sichtbar. Viele Baumwurzeln auf dem Pfad sind mittlerweile freigelegt, weil die Verdrängung und der Hufen der Dicken einsetzt. Das macht den Spass zum Hindernisparcours wo man seine Augen stets auf dem Boden haben muss, damit man sich nicht auf die Fresse legt.\n\nBeim heutigen Andrang kam es am Treppenaufstieg zu Wartezeiten wie am Hillary Step im Himalaya. Coach Lars nutzte den Stau für etwas Bergsteiger-Folklore: Gemäss Überlieferung müsse jeder 12. Dicke beim Anaconda-Treppenaufstieg sein Leben lassen — und als Letzter in der Schlange könnte es rechnerisch Severin treffen. Passiert ist gar nichts. Nomal Schwein gha gopfertelli.\n\nIm Gegenteil: Rocket-Man schwitzt nicht mal richtig. Die Expedition kam einstimmig zum Schluss, dass er nur aus Helium und Liebe besteht — anders ist sein gemütliches, schwereloses Wanken nicht zu erklären."
    },
    {
      date: "2026-07-23",
      typ: "waage",
      title: "Einer fehlt, einer schwindet",
      text: "Erster Waagtag ohne Mikl — und die Lücke füllt sich auf unheimliche Art: Coach Lars schrumpft schon wieder. 82,4, nochmals 0,4 weniger. Wer erben soll und stattdessen verdunstet, hat das Konzept nicht begriffen oder aber - die zwei Mähdrescher fressen dem Kommunal-Sprenzel alles weg.\n\nBei den Dicken läuft's einigermassen rund (wie sollte es auch anders): Gordo drückt sich mit 159,5 wieder unter die Schallmauer — mit minus 1,0 zumindest mal ein Lebenszeichen. Die Wurst-Kur, das Laufpensum, irgendwas wirkt. Rocket-Man hält derweil stoisch an seinen 147,6 fest — auf das Gramm genau wie letzte Woche. Wie ein zuverlässiges Uhrwerk. Nur die Richtung müsste noch justiert werden."
    },
    {
      date: "2026-07-27",
      typ: "lauf",
      title: "Kinder-Coaches und Temu-Herzbuben",
      text: "Skinny Bitch Monday mit halber Belegschaft: Coach Lars flickte im Auftrag des Pöbels noch Wasserleitungen, und auch Los Kropfos liessen sich nach ihrem vollmundigen Schnupperkurs-Gelübde nicht blicken. So blieben die Temu-Variante der Wildecker Herzbuben ganz unter sich — motiviert und angetrieben von Gordos Kindern, die kurzerhand das Coaching übernahmen. Kinder-Coaches sind völlig vertretbar, solange wir mit ihnen keinen Waffenmarsch machen. Nicht durchdrehen ihr politisch Korrekten. Ist ja nur der Schattseitenwald, nicht der kongolesische Dschungel.\n\nSportlich trennten sich die Wege: Gordo nahm den Skinny-Bitch-Trail mit Anaconda-Loop unter die Hufe, Rocket-Man entschied sich für die ordinäre Runde. Er wolle bei Kräften bleiben — morgen um drei Uhr früh fährt er mit Ariel für irgendein Ersatzteil nach München. Die Redaktion vermutet allerdings, dass er sich in Schland bloss ein paar McRib's hinter den Fressbalken schieben will. Welcher Simmentaler fährt schon ausserhalb von Wiesn oder Baumaschinen-Messe dorthin? Ja, ja, janu. Der Spass sei dem Brummer gegönnt. In Kilo Veritas."
    },
    {
      date: "2026-07-30",
      typ: "waage",
      title: "Der McRib hat zugeschlagen",
      text: "Waagtag, und die Beweisführung ist abgeschlossen: Rocket-Man legt 0,3 zu (147,9) — das «Ersatzteil» aus München hatte offenbar Gurke, Zwiebeln und üppig BBQ-Sauce dran. Die Redaktion verbucht die Prognose als Volltreffer und schickt die Spesenabrechnung direkt an McDonald's nach Bayern.\n\nGordo hingegen liefert: 158,9, nochmals 0,6 weniger — solider Wert, auch wenn die paar Gramm bei einem 350 Pfünder lächerlich wirken. Der Schleichlauf vom Mittwoch scheint sich ausbezahlt zu haben. Und Lars? 82,2. Der Coach verdunstet weiter wie Nebelschwaden über der Simme. Wahrscheinlich liegt es an der vielen Arbeit, da der andere Gemeindeknecht noch Urlaub macht. Noch 0,2 pro Woche weniger, und wir werden ihn künstlich ernähren müssen."
    },
    {
      date: "2026-08-03",
      typ: "lauf",
      title: "Sherpas aus T-Heiland",
      text: "Am Start diesmal: Rocket-Man, Gordo und die Hermanos Los Kropfos — zurück für eine zweite Runde Wahnsinn. Coach Lars fehlte wegen Theatersaison, liess der Truppe aber vorab ein Briefing zukommen. Der Auftrag darin war klar: Weil sich Sevl letzten Montag den Anaconda-Loop gespart hatte, hätte er ihn heute zur Strafe doppelt zu laufen. Ob er das getan hat, weiss keine Sau. Die Auswertung der Wildkamera-VARs läuft — bis dahin gilt die Unschuldsvermutung, gewertet wird solange nur eine Runde.\n\nLosgetroolet wurde erst um 20:10, weil Sevl mutmasslich wieder zweimal zu Abend ass. Gordo spielte sich derweil als Bergführer auf — und blieb ausgerechnet im Loop, beim Wiederaufstieg in die Todeszone, an einem harzigen Baum kleben (man munkelt auch Kreislauf oder mimimi). Dort musste der Expeditionsleiter die zwei Sherpas aus T-Heiland vorbeiwinken. Das zweite Stück Meertrübeli-Kuchen zum Znacht war rückblickend keine gute Idee.\n\nAuch so spät loszugehen war dämlich. Schliesslich nähern wir uns dem Herbschtmonet und die Lichtverhältnisse wurden mies. Das könnte bei den stoggligen Baumwürzen die überall auf dem Track liegen zur nächsten Todesfalle werden. Und davon gibt es auf dem Ogi bereits genug. Erst letzte Woche wurde eine Frau mittleren Alters hier von zwei Killer-Wespen überwältigt und musste mit der Rega ausgeflogen werden. Jaja, der Skinny-Bitch-Trail ist kein Räbäliechtli-Umzug und gefährlicher als mit einem SCB-Trikot beim Jauner Schafscheid einzumarschieren. Aber hey, mit etwas Abstand auf die Kropfos kamen unsere Baby-Rhinos dann doch noch halbwegs lebendig im Grydbödeli an. Alles nochmal gut gegangen. Doch das Rega-Premium Abo für Tierkadaver wäre wohl eine Überlegung wert."
    },
    {
      date: "2026-08-06",
      typ: "waage",
      title: "Wasser sparen statt Kilos verbrennen?",
      text: "Die Welt trocknet aus und brennt — nur die Runden sind antizyklisch unterwegs: Statt Kilos zu verbrennen, lagern sie Wasser ein. Das Merkblatt der Gemeinde zum Wassersparen scheinen sie etwas zu ernst genommen zu haben. El Gordo verliert 0,1 auf 158,8 — ein Päckli Aufschnitt, oder rechnerisch: 0,06 Prozent des Gesamtgewichts. Bei diesem Tempo ist das Zielgewicht etwa zum Ende der Menschheit erreicht. Rocket-Man hält stoisch seine 147,9 — zum dritten Mal fast dieselbe Zahl. Es wird höflich angefragt, ob seit dem Kauf der Waage noch der Sticker über dem Display klebt. Wobei man das schwere Küken auch in Schutz nehmen muss. Wurde er am Wochenende doch von Bürki Märki zum Mästen nach Hause eingeladen.\n\nSexybless steht bei 82,2, immerhin verdunstet er nicht weiter. Die Diagnose ist eindeutig: Theater verbrennt im Gegensatz zum Heuen keine Kalorien. Es wird zudem vermutet, dass er deswegen auch das Liebemachen schleifen lässt. Kann aber auch daran liegen, dass ihm die katholische Verwandtschaft seiner Freundin ausserehelichen GV verboten hat. Das würde auch seine freiwillige Spende an Swissgenetics erklären.\n\nWas ist bloss los bei den Bitches? So kann das nicht weitergehen. Die Armee braucht ihre Super-Pumas zum Wasserfliegen — nicht, um zwei Wonneproppen aus dem Wald zu bergen. Noch ein paar solche Wägungen und das Projekt wird zur nationalen Bedrohung erklärt. Was würde Fitness-Queen Nella Martinetti dazu sagen, wenn sie noch unter uns wäre? Vielleicht sollte man bei der Krankenkasse nachfragen, ob die in Boltigen beliebte Rabattaktion für Magenbypässe noch läuft..."
    },
    {
      date: "2026-08-10",
      typ: "lauf",
      title: "Bauer ledig sucht — die Expertenrunde",
      text: "Gestartet wurde mit etwas Verspätung, dafür kam die Truppe gut durch. Beschallt war der Wald diesmal von der Stalin-Orgel der Neuzeit — dem Mähwerk der Landwirtschaft. Die Bauern versuchen bei dieser Trockenheit, aus drei Hektaren wenigstens noch ein Silo-Bälli rauszupressen. Taktisch wurde der Spiess umgedreht: Ausgerechnet der ewige Nachzügler Rocket-Man durfte die Vorhut geben und diktierte das Tempo bis zur Streckenhälfte. Vorne in Boltigen übernahmen dann Los Kropfos das Kommando. El Corto fing gar an zu tschoggen — und kassierte vom Schiedsgericht prompt eine Verwarnung, weil er auf der Scheitwegenstrasse nicht regelkonform stets einen Fuss am Boden hatte. El Barbudo hängte sich an, Sevl folgte dem Altranzigen — und der zeigte hitzebedingte Abnutzungserscheinungen und fluchte unentwegt über die harten Konditionen.\n\nIm Zielraum wurden anschliessend die regionalen Reality-TV-Stars von «Bauer, ledig, sucht» verhandelt. Das Gremium kam zum Schluss: Publikumsliebling Hansjürg aus Oberwil hat seine Herzdame professionell karisiert, während Priska aus demselben Dorf im Grunde immer noch einen günstigen Knecht sucht. Einigkeit herrschte auch darin, dass die Taubentaler-Legende Rubin Hansüelu — wäre er denn ledig — die Quoten des Formats durch die Decke jagen würde. Von ihm wären in zwanzig Jahren noch Memes im Umlauf. Hä."
    },
    {
      date: "2026-08-13",
      typ: "waage",
      title: "Alle drei in die richtige Richtung",
      text: "Man notiere den 13. August: Zum ersten Mal in der Geschichte dieses Projekts bewegen sich alle drei Gewogenen in die richtige Richtung. Coach Lars legt satte 0,3 zu (82,5) — eine prave Blutwurst geerbt, die angedrohte Zwangsernährung ist damit vom Tisch. Die Dicken sind stolz auf den Sittenstrolch.\n\nGordo drückt auf 158,5 — nochmals 0,3 weniger, besteht aber trotzdem noch zu 51.9% aus Fett. Die 6,8 Kilo Gesamtverlust entsprechen in etwa seinem Geburtsgewicht. Und der Raketenmann? 147,8, minus 0,1. Die Waage zeigt tatsächlich eine neue Zahl — der Sticker über dem Display ist also offiziell entfernt. Es geht vorwärts bei den Bitches. Huerä langsam, aber die Schnellsten waren sie eh noch nie."
    },
    {
      date: "2026-08-17",
      typ: "lauf",
      title: "Super Pursuit Mode im Schattsitewald",
      text: "Nach dem erlösenden Geplätscher über den halben Tag öffnete sich abends ein Zeitfenster besten Laufwetters. Durch den pflätschnassen Wald zu traben war eine Premiere seit dem Skinny-Bitch-Urknall Anfang Juni. Die Guschti am Waldwegrand beäugten die pummeligen Trottel nervös — verständlich, man bringt schliesslich etwa dasselbe Schlachtgewicht auf die Waage.\n\nZuerst sah es danach aus, als würden Los Kropfos mal wieder lieber Oberwils Weissenstalden besuchen, statt mit den gottlos Verfressenen zu schwitzen. Aber nichts da: Mit zehn Minuten Rückstand startete El Barbudo eine unglaubliche Aufholjagd, holte die Dicken noch vor der Halbzeit in Boltigen ein — und überholte sie gleich. Fortan dominierte der Bärtige das Feld; die Adipösen sahen ihn erst im Grydbödeli wieder. Wie er das gemacht hat, weiss kein Mensch. Ein Doping-Missbrauch wird geprüft. Möglicherweise karrisiert er heimlich doch ein frommes Mädchen und hat den grossen Gasförmigen um Knight Riders Super Pursuit Mode gebeten.\n\nSeinen Bruder El Corto muss man derweil für sein Fernbleiben entschuldigen: El Barbudo teilte ihm erst 15 Minuten vor dem Start mit, dass er auf den Ogi geht. Das hätte der mit seinen kurzen Beinen nie rechtzeitig aus dem Niedersimmental ins Grydbödeli geschafft."
    },
    {
      date: "2026-08-20",
      typ: "waage",
      title: "Bestwerte im Doppel Whopper",
      text: "Es scheint zu stimmen, was die Alten sagen: Regen macht schlank. Nach der Premiere im pflätschnassen Wald liefern die Dicken die beste Wägung seit dem Urknall ab. El Gordo lässt ein ganzes Kilo liegen — 157,5, Bestwert, macht 7,8 seit Start. Vielleicht war's die Aufholjagd von El Barbudo, die die Verfolgten zu Höchstleistungen peitschte. Rocket-Man legt gleich nach: 147,3, minus 0,5 — sein bester Wochenwert, seit die Waage stickerfrei ist.\n\nCoach Lars hält derweil stoisch seine 82,5 und verteidigt damit die geerbte Blutwurst von letzter Woche. Kein Erben, kein Verdunsten — der Mann hat offenbar sein Gleichgewicht gefunden. Zusammen fehlen den Bitches damit fast zehn Kilo seit dem Start. Weiter so, und die Guschti am Waldwegrand können sich wieder entspannen."
    },
    {
      date: "2026-08-24",
      typ: "lauf",
      title: "Der Leberwurst-Express",
      text: "Zu zweit pflügten Sevl und Gordo durch den Wald wie auf dem Tandem. Vorbei ging's an wildgewordenen Wespen, die diesmal keine Chance hatten, dem Leberwurst-Express hinterherzukommen — die Rega konnte am Boden bleiben.\n\nAm Turning-Point vorne in Boltigen dann die Heldentat des Tages: Auf der Scheitwegen-Strasse sass eine kleine Maus, mitten auf der Fahrbahn. Die zwei Kolosse hielten an, bargen das Tierchen und trugen es ins sichere Gras. Man erinnere sich: Anfang Juni lag auf dem Anaconda-Trail noch eine tote Maus als böses Omen — heute rettet der Express ihresgleichen das Leben. Der Kreis schliesst sich. Grosser Ranzen, grosses Herz.",
      photoDir: "assets/runs/2026-08-24",
      photos: [
        { file: "wurstfinger-maus", caption: "Wurstfinger locken die Maus in Sicherheit." }
      ]
    },
    {
      date: "2026-08-27",
      typ: "waage",
      title: "Das Experiment nimmt Fahrt auf",
      text: "Wer Mäuse rettet, wird belohnt — hat die Waage heute früh bewiesen. Ein paar Tage nach der Heldentat fahren die Ränzlinge die beste Wägung aller Zeiten ein: El Gordo wirft satte 1,6 Kilo ab und steht bei 155,9 — macht 9,4 seit Start, die Zehn-Kilo-Marke ist zum Greifen nah. Rocket-Man zieht mit minus 0,8 nach (146,5) und unterbietet erstmals seit Beginn der neuen Zeitrechnung die 147er-Linie.\n\nZusammen liessen die zwei Troolis diese Woche 2,4 Kilo im Wald — mehr als in manchem ganzen Monat. Ob's das Karma war, der Tandem-Rhythmus oder schlicht die Angst vor den Wespen: Der Güterzug rollt und sollte eigentlich mit einem Cordon-bleu belohnt werden..."
    },
    {
      date: "2026-08-31",
      typ: "lauf",
      title: "Lästern auf Weltniveau",
      text: "Nur die zwei Gründungs-Plauzen am Start — von den Hermanos Los Kropfos fehlte wieder jede Spur. El Corto wurde am Samstag an einem elektronischen Tanzevent gesichtet; dieser schlechte Einfluss könnte einiges erklären. Für die 3,4 Kilometer inklusive Anaconda-Loop brauchte das Duo tätsch eine Stunde — nicht gerade Weltklasse-Performance, aber die Prioritäten lagen woanders: Es wurde derart konzentriert gelästert, dass zwischendurch die Puste zum Laufen ausblieb. Und dann lag da erstmals dieser Geruch in der Luft. Es roch nach Herbst.\n\nPassender Moment für den Blick zurück, denn: exakt drei Monate Skinny Bitch Trail. Die Bilanz seit dem Debut vom 1. Juni: Zusammen hat die Truppe rund 140 Kilometer abgespult und dabei gut 8100 Höhenmeter erklommen — fast einmal von Meereshöhe auf den Everest —, eine Anaconda in die Flucht geschlagen, einen Cervelat-Koffer kassiert und eine Maus gerettet. Das Experiment läuft. Der Herbst kann kommen."
    },
    {
      date: "2026-09-03",
      typ: "waage",
      title: "Pfundiger Rückschlag zum Herbschtmonet",
      text: "Der Waagtag wurde glatt verpennt — die Zahlen vom Donnerstag werden hiermit nachgereicht, und sie erklären vielleicht auch, warum keiner pünktlich auf der Waage stand. El Gordo legt 0,9 zu und steht bei 156,8. Die Rekonstruktion der Ereignisse legt nahe: Hier wurde ordentlich überbordet. Vermutet wird Alkohol in Kombi mit Apèro-Häppchen. Vertammi viele Häppchen!\n\nDer Raketenmann hält derweil seine 146,5 — auf das Gramm genau und weicht damit nicht von seiner Linie. Die kumulierte Zehn-Kilo-Marke muss also noch 1-2 Wochen warten. Kein Drama: Nach drei Monaten weiss man hier, dass Zeit und Beharrlichkeit es regelt. Schliesslich hat es auch Jahre gedauert, sich die Wampen anzufressen."
    },
    {
      date: "2026-09-07",
      typ: "lauf",
      title: "Weidmannsheil auf dem Ogi",
      text: "Solo-Schicht für El Gordo. Schon am Parkplatz in der Schinti gab's Verhandlungen mit einem Vertreter der Jägerzunft: Der wollte sich eigentlich im Ogi-Wald auf die Pirsch legen, stellte aber fest, dass ihm der Dicke das Wild verscheucht, wenn er pfeiffend durch den Wald prustet. Man einigte sich — der Weidmann versucht's weiter taleinwärts. Sicher ist sicher, schliesslich kann der runde Lastkahn schnell mit Rotwild verwechselt werden. Und nachdem die sogar auf Pferde ballern, sind auch die Bitches im Wald nicht mehr ganz sicher. Als gäbe es für Fettleibige über 40 nicht schon genug Risiken auf dem Ogi-Weg, kommt jetzt noch die Wildsaison dazu — obschon es den Pfeffer auch günstig in Eimern aus Tschechien zu kaufen gäbe.\n\nKurz vor dem Ziel ertönte trotzdem ein Schuss, dass dem heute einzigen Teilnehmer die wässrigen Knie schlotterten. Hatte sich der bewaffnete Strolch etwa nicht an die Abmachung gehalten und es auf den Dicken abgesehen — um aus dessen Schmutz die Hauptzutat für die <a href=\"https://www.puralpina.ch/products/murmeltiersalbe-warmend\" target=\"_blank\" rel=\"noopener\">Murmeli-Salbe von Puralpina</a> zu gewinnen?! Während sich der Wänzling noch auf Einschusslöcher kontrollierte, fiel ein zweiter Schuss. Der Abstand dazwischen war so gross, dass das Viech locker Zeit zum Zurückschiessen gehabt hätte, wäre es bewaffnet gewesen. Aber nun gut: Zumindest kommt den Bitches der brünftige Hirsch beim wöchentlichen Meeting nicht mehr in die Quere. Weidmannsheil."
    },
    {
      date: "2026-09-10",
      typ: "waage",
      title: "Kleinlaut in den Herbst",
      text: "Diese Woche gibt es nichts zu kichern — die Zahlen sprechen leise für sich. Gordo legt nochmals 0,2 zu und steht bei 157,0. Zweiter Rückschlag in Folge, und diesmal ist auch keine Ausrede in Sicht. Die Waage hat recht, sie hat immer recht. Man nimmt es mit gesenktem Bauch zur Kenntnis.\n\nRocket-Man hält seine 146,5 — unbeirrbar, unbewegt, wie ein Findling unterhalb der Mittagsfluh. Die Zehn-Kilo-Marke rückt damit in die Ferne statt näher. Kein Gejammer, keine grossen Töne: Am Montag wird gelaufen. In Kilo Veritas — heimatland."
    },
    {
      date: "2026-09-14",
      typ: "lauf",
      title: "Don't Look Back in Anger",
      text: "Am Start die zwei Gründungs-Ränzen und die Hermanos Los Kropfos — und die Viererbande hatte sich etwas Gemeines ausgedacht: Skinny-Bitch-Trail mit verkehrtem Anaconda-Loop. Heisst: zweimal die Stairway to Heaven hoch, was deutlich mühsamer ist als andersherum. Wer das freiwillig macht, hat entweder zu viel Energie oder zu wenig Verstand. Man darf raten, was hier zutrifft.\n\nGesprächsthema Nummer eins: Oasis. Just am Montag haben die Gallagher-Brüder ihre Live-'27-Tour verkündet unter dem Motto: «Come witness the fitness». Man fühlte sich angesprochen. Gordo und El Corto sassen schon letzten Mittwoch in der Vorpremiere der Doku «Don't Look Back in Anger» und hatten Hühnerhaut bis unter die Speckfalten. 2025 gingen die zwei beim Ticket-Gerangel noch leer aus — 2027 soll's klappen: München, Rom oder Knebworth. Nein, nicht soll. Muss. Die Registrierung läuft bis Donnerstag um 17 Uhr; am Wägetag entscheidet sich also doppelt, wer fit genug ist. Zurückgeblickt wurde unterwegs übrigens ganz ohne Groll: Rocket-Man trabte als Schlusslicht hinterher, und auf den kann schlicht niemand sauer sein.\n\nDann die Krise: Ein älterer Herr mit Hund auf dem Weg. Wer geht als Erster am Vierbeiner vorbei? Es wurden Streichhölzer gezogen — gelebte Demokratie auf dem Ogi. Das grössere Drama erlebte allerdings der Herr: Er hatte die herannahende Herde nicht bemerkt und erschrak fürchterlich, als sie von hinten auftauchte. Auf dem Rückweg vertöörleten sich die Los Kropfos noch mit psychedelischen Pilzen am Wegesrand. Janu, Hauptsache alle haben überlebt. Live Forever, in kilo veritas."
    },
    {
      date: "2026-09-17",
      typ: "waage",
      title: "Einer rauf, einer runter",
      text: "El Gordo dreht den Trend: minus 0,7, neu 156,3. Das macht exakt 9 Kilo seit Start — die Zehner-Marke liegt wieder in Reichweite. Dafür erwischt es diesmal den Jüngeren: Der Raketenmann legt 0,3 zu und steht bei 146,8. Erstmals seit Wochen bewegt sich der Koloss — nur in die lätze Richtung.\n\nUnterm Strich also ein Unentschieden mit Tendenz nach unten. Und heute um 17 Uhr schliesst die Oasis-Registrierung — ob es 2027 klappt, zeigt sich später. Die Waage hat schon geantwortet."
    },
    {
      date: "2026-09-21",
      typ: "lauf",
      title: "Und dann kam Dolly... NICHT!",
      text: "Fixe Runde heute: Ogi-Weg samt Anaconda-Loop, am Start El Gordo und Rocket-Man. Es ging gerade noch so ohne Stirnlampe — und selbst wenn nicht: Der speckige Teint strahlte derart durch den dämmrigen Wald, dass das Friteusen-Geschwader keinerlei Orientierungsprobleme hatte. In der Ferne röhrten noch immer die Hirsche. Die Dicken röhrten zurück. Ob das drüben als Balz oder als Kampfansage ankam, ist nicht überliefert.\n\nVon einem Klossner weit und breit keine Spur. Dabei hatte Coach Lars gegenüber Gordos Sohn noch verlauten lassen, ab heute pfeife dann wieder «ein anderes Vögeli». Gepfiffen hat es dann woanders: Weil der Theater-Text noch nicht sitzt, ging's für Mr. Sexybless nochmals zur Probe. Die Theatergruppe Lampenfieber bringt «…und dann kam Dolly!» auf die Bühne — am 26., 27. und 30. September in der MZH Reidenbach. Untertitel laut Flyer: «Tempo 80». Auf dem Ogi-Weg wäre das neuer Streckenrekord. Und wenn wir schon bei den 80er sind: Der Altränzling hat just heute seinen Jahrgang in Kilometern absolviert (zusammengezählt notabene).\n\nAb Oktober dürfte der Coach dann wieder mittun. Höchste Zeit, denn es gilt einen Plan zu schmieden: Wie kriegt die Gemeinde den Skinny-Bitch-Trail im Winter schneefrei? Ausweichen liegt nicht drin — überall sonst würden die tapsigen Rösti-Mähdrescher ständig auf die Fresse fliegen. Wir werden sehen. In Kilometer veritas.",
      photoDir: "assets/runs/2026-09-21",
      photos: [
        { file: "flyer-dolly", caption: "Theatergruppe Lampenfieber: «…und dann kam Dolly!» — 26., 27. und 30. September, MZH Reidenbach." }
      ]
    },
    {
      date: "2026-09-24",
      typ: "waage",
      title: "Caquelon à discrétion",
      text: "Eigentlich hätte die Waage heute zurückschlagen müssen. Am Freitag lud die <a href=\"https://lenk-milch.ch/\" target=\"_blank\" rel=\"noopener\">Lenk Milch AG</a> zum Jubiläum — Fondueplausch à discrétion. Und beide Bitches sassen am Caquelon. Wer die zwei kennt, weiss: «All you can eat» ist für sie keine Einladung, sondern ein Auftrag. Brotwürfel um Brotwürfel wurde die Käsesuppe trockengelegt und dazu Unmengen an Weisswein in den Schlund gekippt (um nicht zu dehydrieren👆).\n\nUnd trotzdem zeigt der Zähler nach unten. El Gordo verliert 0,5 und steht bei 155,8 — neuer Bestwert, 9,5 Kilo seit Start. Bis zur Zehner-Marke fehlt nur noch ein halbes Kilo. Rocket-Man zieht mit minus 0,3 nach und landet wieder bei 146,5. Zusammen 0,8 Kilo weniger — in einer fucking Fondue-Woche! Milchfett scheint den Buben nicht auf die Schwarte zu schlagen. Die Wissenschaft steht vor einem Rätsel. In Caquelon Veritas."
    },
    {
      date: "2026-09-28",
      typ: "lauf",
      title: "Risikosport: Waldspaziergang",
      text: "Coach Lars hatte wieder wichtiges Büsney-Zügs zu erledigen und liess die Truppe einmal mehr sitzen. Die Los Kropfos? Seit Wochen verschollen. Die Gummibären-Bande störte das wenig: El Gordo und Rocket-Man zogen den Ogi-Weg samt Anaconda-Loop eben zu zweit durch. Allein waren sie trotzdem nicht. Gesehen hat man zwar nichts, aber im Wald war es auffallend lebhaft. Die Mäuse scheinen Saison zu haben — hinter jeder Kurve raschelte es im Laub.\n\nAuf dem Rückweg von Boltigen stogelten die zwei Maulwürfe von einer Wurzel zur nächsten und schrammten wieder einmal knapp an einem Oberschenkelhalsbruch vorbei. Schuld ist die Dämmerung: Ab halb acht ist unter den Baumkronen kaum noch etwas zu erkennen. Oder der Diabetes, der bekanntlich zuerst auf die Augen schlägt. Item: Ab nächster Woche werden Stirnlampen montiert. Man muss das Schicksal ja nicht herausfordern — in dieser Gewichtsklasse ist ein abendlicher Waldspaziergang ohnehin mehr Risikosport als alles, was die Basejumper im Lauterbrunnental veranstalten."
    },
    {
      date: "2026-10-01",
      typ: "waage",
      title: "ZWEISTELLIG!",
      text: "Es ist vollbracht: Der Altölige hat 700 Gramm verloren und steht bei 155,1 — macht 10,2 Kilo seit Start. Die Zehner-Marke ist gefallen, El Gordo ist offiziell zweistellig (zumindest im Defizit, nicht im Total). 700 Gramm, das entspricht übrigens exakt dem gerade noch akzeptablen «Wohlfühlgewicht» eines Cordon-bleus. Unter 500 Gramm steigen die Bitches gar nicht erst ins Rennen — dann wird lieber der Fitnessteller bestellt, garniert mit einer kilönigen Schweinshaxe. Den Knochen nicht mitgerechnet.\n\nWas Rocket-Man übers Wochenende eskaliert hat, weiss niemand. Fest steht nur: Es war pfundig — exakt pfundig, plus 500 Gramm. Neu 147,0. Ein ehemaliger Coach dieser illustren Laufgruppe hat einst verraten, warum er nicht mehr wiegt als ein neunjähriges Mädchen: Sein Fitnessteller besteht aus einem Fertigsalat (samt Sauce) vom Volg und zwei Goldere-Steaks aus der Boltig-Metzg. Vielleicht sollten wir uns mehr Tipps holen — und umsetzen! In Kilo Veritas. Arrivederci."
    },
    {
      date: "2026-10-12",
      typ: "lauf",
      title: "Gusti statt Ogi",
      text: "Kein Ogi-Weg diesmal — Coach Lars hatte andere Pläne. Die Gusti mussten vom Bergblick in den Beret gezügelt werden, und wer die Bitches kennt, weiss: Wenn’s nach Arbeit riecht, sind sie zur Stelle. Mehr oder weniger. Die Pummel waren nämlich spät dran, Lars und Bauernbruder Hombre längst mit der Herde unterwegs. Erst kurz vor dem Überbäuerter Andy B. stiessen die zarten Fichten dazu.\n\nDanach ging’s über einen Krüppelweg runter in den Ruersgraben und drüben wieder rauf ins Gstüss. Gut vier Kilometer, über 300 Höhenmeter abwärts. Von «Treiben» kann allerdings keine Rede sein — das Tempo der Dicken hätte kein Rind beeindruckt. Eher zogen die Viecher die Bitches hinter sich her. Weil die Aktion spontan war, ging vergessen, den Los Kropfos Bescheid zu geben. Die drehten derweil pflichtbewusst ihre Runde auf dem regulären Skinny-Bitch-Trail — allein.\n\nNach rund einer Stunde Einsatz brachte ein Mann im roten Helly-Hansen die Truppe zurück zum Ausgangspunkt. Dort wurde die Regeneration eingeläutet: zwei Stunden Bier beim Überbäuerter. Auf eine Stunde Bewegung zwei Stunden Flüssignahrung — ein Verhältnis, das jedem Sportmediziner die Tränen in die Augen treibt. In Kilo Veritas.\n\nPS: Letzte Woche gab’s keine Updates. Der Wurstfingerige hinter der Tastatur war im Urlaub.",
      photoDir: "assets/runs/2026-10-12",
      photos: [
        { file: "gusti-herde", caption: "Die Herde im Anmarsch — wer hier wen treibt, bleibt offen." },
        { file: "gusti-abmarsch", caption: "Ab in den Ruersgraben, im letzten Tageslicht. Die Viecher vorneweg." }
      ]
    },
    {
      date: "2026-10-15",
      typ: "waage",
      title: "Pasta la vista, Bestwert",
      text: "Der Italien-Urlaub der ältesten Bitch war ein voller Misserfolg. Kaum eine Woche ohne Aufsicht, und schon mästete sich der Mähdrescher im benachbarten Ausland: plus 3,2 Kilo, neu 158,3. Die Zehner-Marke, vor zwei Wochen noch stolz gefeiert, ist wieder Geschichte — vom zweistelligen Defizit bleiben magere 7,0 Kilo. Arrivederci, Zweistellig.\n\nRocket-Man hält derweil seine 147,0 — kein Gramm rauf, kein Gramm runter. Und Coach Lars stand nach acht Wochen Funkstille erstmals wieder auf der Waage: 82,3, minus 0,2. Erben misslingt weiterhin. Immerhin einer, der nicht in Italien war. In Kilo Veritas."
    },
    {
      date: "2026-10-19",
      typ: "lauf",
      title: "Brückenzoll ir Schinti",
      text: "Der Dicke hat vergessen, den Los Kropfos Bescheid zu geben — aber die drei waren eh zu früh dran. Spontan um 18 Uhr ging’s los, sonst hätte man nichts mehr gesehen. Denn die Widrigkeiten nehmen zu. Nach drei Wochen Absenz ist der Ogi-Weg kaum noch zu erkennen, auf der Rennstrecke liegt ein Haufen Laub, und der Coach hat den Laubbläser vergessen. Ob die Bitches dem Winter trotzen? Das wird auf jeden Fall spannend.\n\nDie Stirnlampen-Variante wäre einfach, aber hässlich. Man fragt sich, ob die Boschenie-Beleuchtung von Taxi-Samuel noch existiert — und ob man sich damit einen eigenen Winterwanderweg in den Ogi setzen sollte. Dann könnte man den Dicken nachts von der gegenüberliegenden Talseite aus beim Schwitzen zusehen. Die Tarnung des Waldes verlässt sie ja ohnehin bald.\n\nWegen eines Unfalls auf der Talstrasse herrschte bei der Schinti-Brücke reger Verkehr. Beinahe hätte man sich gegen die Lauferei entschieden und stattdessen 5 Fräichi Brückenzoll kassiert — oder das Ding niedergebrannt, sollten noch mehr Stauumfahrer auftauchen. Unterwegs klopfte Coach Lars auf den Busch, um eine riesige Maus zu verscheuchen. Er weiss: Seine Schützlinge haben nicht nur das Gewicht von Elefanten, sondern auch deren Angst vor Mäusen. Würden die zwei Dickhäuter in Panik geraten, wäre der Schattseitenwald kaum noch aufzuforsten. Himmuheiland."
    },
    {
      date: "2026-10-22",
      typ: "waage",
      title: "Jo-Jo nach Lehrbuch",
      text: "Nach dem desaströsen Italien-Abstecher beweist der verfressene Gordo weiterhin, wie dynamisch und abscheulich unvernünftig er is(s)t. Das Gewicht geht rauf und runter wie ein Bügel am Zügwegen: minus 3,0, neu 155,3. Damit sind die zehn Kilo seit Start wieder exakt beisammen. Rocket-Man legt mit minus 0,7 einen neuen Bestwert hin (146,3), Coach Lars verliert 0,2 (82,1) — das Erben will einfach nicht klappen. In Kilo Veritas."
    },
    {
      date: "2026-10-26",
      typ: "lauf",
      title: "Dornen-Krieg in der Hausmatte",
      text: "Kein Ogi diesmal — in der Hausmatte wartete Arbeit. Das Memphis-Kings-Club-Lager war derart verwuchert, dass Handeln Pflicht war, bevor der Dschungel die Garagen ganz verschluckt. Nachbar Trikel hatte die Vorarbeit geleistet (Merci!), den Rest erledigten die Vollschlanken unter sich — alle anderen waren verhindert. Einzig die Kinder des Ältesten standen ihnen bei, als es darum ging, die verdammten Dornen (stacheliger als jede Schwiegermutter) in Rocket-Mans viel zu kleinen Anhänger zu murksen.\n\nDer Murks ging bei der Entsorgungsstelle weiter: Das Geäst musste auf die bereits gut gefüllte Grünmulde gehievt werden, wo jeder Ast zurückschlug. Die Schwammigen zogen sich diverse Verletzungen zu — Kratzer, Stiche, Schürfungen. Es war wie im Krieg. Den sie allerdings gewannen. Selbst die Natur musste merken, dass man sich nicht mit 600 Pfund Boltiger Schwungmasse anlegt.\n\nIn der Kilometer-Statistik gibt’s kein Update, pflätschnass waren sie trotzdem. Mission beendet. In Kilo Veritas.",
      photoDir: "assets/runs/2026-10-26",
      photos: [
        { file: "hausmatte-garagen", caption: "Das Schlachtfeld: Die Garagen sind wieder sichtbar, der Dschungel liegt am Boden." },
        { file: "gruenmulde", caption: "Die Kriegsbeute — Grünmulde bis über den Rand, nachts um halb Feierabend." }
      ]
    },
    {
      date: "2026-10-29",
      typ: "waage",
      title: "Die Hand in der Güetzi-Dose",
      text: "Schlachtgewicht 156,0 — plus 0,7 für El Gordo. Die Ursache ist schnell gefunden: Vor zwei Wochen war er bei Kambly in Trubschachen, und seither steckt tagsüber stets eine Hand in der Güetzi-Dose. Bretzeli, Butterfly, Japonais. Von den zehn Kilo seit Start bleiben noch 9,3.\n\nChorberi-Hund Rocket-Man dagegen zieht stur seine Linie: minus 0,3, neu 146,0 — wieder ein Bestwert, drei Kilo seit Start. Und Coach Lars bringt 82,0 Kilo pure Erotik auf die Waage, minus 0,1. Erben misslingt, Verführen gelingt. In Kilo Veritas."
    },
    {
      date: "2026-11-02",
      typ: "lauf",
      title: "Einen Bären aufbinden",
      text: "Der Ogi-Weg blieb verwaist: El Gordo musste passen, der Dicke liegt schwer an Männergrippe darnieder. Schleifen lassen dürfe man es deswegen aber nicht, liess er vom Krankenlager ausrichten. Das nahmen zwei wörtlich: Mr. Sexybless und Rocket-Man secklten hurtig aufs Bäderhorn, obwohl es bereits stockdunkel war.\n\nWas dann geschah, ist nur durch Coach Lars überliefert und deshalb mit Vorsicht zu geniessen: Sevl geriet in einen Kampf mit einem Bären, es war grausam mitanzusehen. Nach zehn Minuten schweren Leidens erlag der Bär seinen Verletzungen. Das Handy hatte Sevl dem Verdammten mit solcher Wucht in die Fresslucke geschlagen, dass das Tier das Vibrieren im Enddarm spürte — weshalb der Sieger selbst für keine Stellungnahme erreichbar war. Lars hat noch immer Gänsehaut.\n\nDanach soll Sevl laut El Corto in einem Pferd geschlafen haben, <a href=\"https://www.youtube.com/watch?v=6_4iEFQcEhg\" target=\"_blank\" rel=\"noopener\">wie in The Revenant</a>. El Gordo hat die Szene vom Krankenbett aus mehrfach studiert und kommt zum Schluss: Ein Pferdekadaver würde nicht reichen, damit Rocket-Man darin schlafen könnte. El Corto hätte sich für einen solchen Stunt erst nach alter Bear-Grylls-Manier mit der eigenen Pisse Mut antrinken müssen. Und El Barbudo gesteht, alles heimlich aus sicherer Entfernung beobachtet zu haben; zu Hilfe geeilt wäre er wohl nicht.\n\nFür die Akten: Die Beweisfotos stammen aus der KI, Bär und der Raketenmann sind wohlauf. Kilometer gibt’s keine.",
      photoDir: "assets/runs/2026-11-02",
      photos: [
        { file: "baederhorn-gipfel", caption: "Beweisstück 1: Gipfel, Abendrot, Daumen hoch. Noch ahnt der Bär nichts." },
        { file: "baer-nahkampf", caption: "Beweisstück 2: Der Moment, in dem dem Bären dämmert, mit wem er sich angelegt hat." },
        { file: "baer-zeuge", caption: "Beweisstück 3: Hinten rechts hinter dem Baum El Barbudo, der stille Zeuge." }
      ]
    },
    {
      date: "2026-11-05",
      typ: "waage",
      title: "Männergrippe-Diät",
      text: "Die Männergrippe hat El Gordo niedergestreckt, und die Waage dankt es ihm: 153,6, minus 2,4 in einer Woche. Das ist ein neuer Bestwert, und mit 11,7 Kilo seit Start ist die Zehn-Kilo-Marke deutlich zurückerobert. Wer krank im Bett liegt, kommt eben nicht an die Güetzi-Büchse.\n\nRocket-Man und Coach Lars dagegen stehen wie in Stein gemeisselt: 146,0 und 82,0, auf das Gramm gleich wie letzte Woche. Ob der Bärenkampf zu viel Energie gekostet hat oder einfach zu wenig, bleibt offen. Offen bleibt auch, ob die beiden überhaupt eine Waage haben. Janu, In Kilo Veritas."
    },
    {
      date: "2026-11-09",
      typ: "lauf",
      title: "Das dicke Einzelkind",
      text: "Der Ogi-Weg samt Anaconda-Loop sah diesmal nur einen: El Gordo, Einzelkind von drei Geschwistern, zog schon um 16 Uhr los, damit er noch sah, wo er seine Plattfüsse hinstellt.\n\nRocket-Man macht derweil bis in alle Nacht hinein Büsney. Irgendwer muss den Schnee für die Schönen und Reichen im Gstaad bereitstellen. Nicht diesen Schnee, um den kümmern sich die Los Kropfos bzw. deren bolivianische Verwandtschaft. Mr. Sexybless wäre eigentlich angriffig gewesen, aber um 16 Uhr Feierabend machen, das schafft nicht einmal ein Gemeindeangestellter. Das geht schon nur bei Kanton, Bund und der Cablex.\n\nDer Waldboden war derweil in allen erdenklichen Herbstfarben dekoriert, so als hätte jemand hingekotzt. Plus 3,41 km, total 97,32. Die Hunderter-Marke ist in Sichtweite. Nid nahlah Senftä."
    },
    {
      date: "2026-11-12",
      typ: "waage",
      title: "Rocket-Man zündet",
      text: "Diesmal gehört die Bühne dem Raketenmann: minus 0,5, neu 145,5. Das ist ein Bestwert und macht 3,5 Kilo seit Start. Offenbar schmilzt bei ihm nicht nur der Kunstschnee, sondern auch die Fettreserven (die Frauenherzen sowieso).\n\nEl Gordo legt nach der Männergrippe-Diät 100 Gramm drauf, 153,7. Die Genesung zeigt sich zuerst am Appetit. Mit 11,6 Kilo seit Start bleibt er aber klar über der Zehner-Marke. Coach Lars verliert weitere 0,2 auf 81,8: Eine Magersucht kann nicht ausgeschlossen werden. In Kilo Veritas."
    },
    {
      date: "2026-11-16",
      typ: "lauf",
      title: "Auf 100 im Lehnwäldli",
      text: "Es war schon stockdunkel, als sich El Gordo bei der Gryden-Brücke einfand, und er blieb allein. Die Los Kropfos waren verhindert. Mr. Sexybless meldete einen geschwollenen Fuss, wobei sich dieser kaum von den wässerigen Stampfern der Dicken unterschied. Rocket-Man hatte schon am Sonntag vorgeholt und den Ogi samt Anaconda-Loop am Nachmittag allein bestritten. Heute Abend hatte er Feuerwehrübung und war damit der einzige echt Entschuldigte.\n\nNach sorgfältiger Risikoabwägung verzichtete Gordo auf den laubglatten Ogi und lief der Simme entlang ins Lehnwäldli und zurück. Es sollte ja keine ernsthafte Bergungsaktion aus der Feuerwehrübung werden. Es bräuchte nämlich jeden Freiwilligen, um den Doppel-Whopper aus dem Wald zu Habeggern.\n\n4,02 km, flach wie ein Teller, und damit ist es geschafft: El Gordo knackt die 100-Kilometer-Marke, neu 101,34 km. In Kilometer Veritas."
    },
    {
      date: "2026-11-19",
      typ: "waage",
      title: "Gut im Futter vor dem Advent",
      text: "El Gordo hat die 100 Kilometer offenbar als Freipass verstanden: plus 1,7, neu 155,4. Das vorweihnachtliche Mast-Programm läuft auf Hochtouren. Die Mailänderli sind gefressen, noch bevor sie gebacken sind. Die Zehn-Kilo-Marke ist mit 9,9 seit Start wieder futsch, um 100 Gramm.\n\nGanz ohne Komplizen frisst aber auch der Dicke nicht. Rocket-Man legt 0,4 auf 145,9 zu, Coach Lars 0,3 auf 82,1. Endlich einmal gelingt dem Coach das Kilo-Erben, und zwar ausgerechnet jetzt, wo die Dicken nichts verloren haben. In Kilo Veritas."
    },
    {
      date: "2026-11-23",
      typ: "lauf",
      title: "Sperrzone Ogi-Weg",
      text: "In eigener Sache: Dieser Eintrag kommt mit Verspätung. Die Redaktion bittet die grosse Gefolgschaft in aller Demut um Entschuldigung. Der Chronist war offenbar mit Güetzi backen beschäftigt.\n\nGelaufen wurde nämlich sehr wohl. Der Ogi-Weg allerdings ist derart pflätschnass, dass ihn die Hilfsorganisation Dicke ohne Grenzen vorsorglich zur Sperrzone erklärt hat. Zu gross die Gefahr, dass ein ausrutschender Schwergewichtler eine Mure auslöst, wobei sich die Simme stauen und eine Sturzflut halb Boltigen absaufen lassen würde. El Gordo und Rocket-Man wichen deshalb aus, der Simme entlang ins Lehnwäldli und zurück. Flach, sicher, humanitär vertretbar. Plus 4,02 km für beide. In Kilo Veritas."
    },
    {
      date: "2026-11-26",
      typ: "waage",
      title: "Mast-Programm abgebrochen",
      text: "Das vorweihnachtliche Mast-Programm wurde kurzfristig ausgesetzt: El Gordo minus 1,9, neu 153,5. Das ist ein neuer Bestwert um 100 Gramm, mit 11,8 Kilo seit Start ist die Zehn-Kilo-Marke wieder klar zurückerobert. Rocket-Man legt brav nach, minus 0,2 auf 145,7. Coach Lars erbt munter weiter, plus 0,4 auf 82,5. Zwei Wochen Erbfolge am Stück, langsam wird der Coach unheimlich.\n\nAusser Konkurrenz meldet sich El Corto mit 74 Kilo. Die Wertung beginnt allerdings erst bei 80, darunter gilt man hier als Chrüppi und zum Zuschauen verdammt. In Kilo Veritas."
    },
    {
      date: "2026-11-30",
      typ: "lauf",
      title: "Polyester gegen Väterchen Frost",
      text: "El Gordo zog die Lehnwäldli-Runde allein, gemütlich und im Dunkeln. Die Polyester-Trainingshose erwies sich dabei als modisches Statement, nicht als Kälteschutz. Der Frost pfiff ungehindert durch, an Stellen, die hier nicht näher beschrieben werden.\n\nDie Kollegen waren derweil systemrelevant im Einsatz. Rocket-Man produzierte als Beschneiungstechniker Schneeflocken für die Pisten, Coach Lars streute als Wegmeister Salz auf die Strassen, damit sie wieder wegschmelzen. Ein Kreislauf, der sich selbst erhält, ganz ohne Kalorienverbrauch. Die Los Kropfos blieben unauffindbar, vermutlich war es den Semi-Thais schlicht zu kalt."
    },
    {
      date: "2026-12-03",
      typ: "waage",
      title: "Neuer Tiefpunkt, im besten Sinn",
      text: "El Gordo meldet sich am Donnerstagmorgen mit 152,5. Minus 1,0, neuer Bestwert, 12,8 Kilo seit Start. Die Frage von El Corto, ob er sich beim Wiegen nicht auf der Keksdose abgestützt habe, wird hiermit amtlich verneint. El Gordo selbst rechnet allerdings vor, das alles diene nur dazu, sich in den nächsten 30 Tagen zurück auf 160 zu katapultieren.\n\nRocket-Man dagegen hat die Beschneiungssaison offenbar mit Fondue-Saison verwechselt: plus 0,8 auf 146,5. Coach Lars schweigt, die Waage vermutlich auch.\n\nAusser Konkurrenz meldet El Corto 75, El Barbudo 136,324 Kilo. Die Schweinefett-Saison habe er unterschätzt, mit drei bis vier Kilo habe er gerechnet. Am Morgen nach dem ersten Advent zeigte die Waage dann aber zäck sieben Kilo mehr. In Kilo Veritas."
    },
    {
      date: "2026-12-07",
      typ: "lauf",
      title: "Midlife am Simmeufer",
      text: "El Gordo zog die Lehn-Runde wie (fast) gewohnt allein (Heilanddonner!). Unterwegs lief ihm der Eineiige über den Weg, der ennet der Simme wohnt. Was als kurzer Gruss begann, wurde zur Selbsthilfegruppe auf dem Simme-Damm. Die beiden kamen gemeinsam zum Befund: Midlife-Krise. Die Symptome sind eindeutig, man braucht viel Schlaf, und richtig Spass macht eigentlich nur noch, was irgendwie mit Alkohol zu tun hat.\n\nEin ärztlicher Befund ist nicht überliefert. Immerhin, gelaufen ist er. Plus 4,02 km, total 113,40."
    },
    {
      date: "2026-12-10",
      typ: "waage",
      title: "Schweigen ist Gold, Gewicht ist geheim",
      text: "El Gordo legt 0,6 zu, neu 153,1. Mit 12,2 Kilo seit Start bleibt die Zehner-Marke aber komfortabel im Rückspiegel. Rocket-Man macht den Ausrutscher der Vorwoche wieder wett: minus 0,8, zurück auf 145,7, das sind 3,3 Kilo seit Start.\n\nCoach Lars verweigert die Angabe. Die Redaktion vermutet, dass er unter die 80er-Marke gefallen ist und es ihm schlicht peinlich ist, weniger zu wiegen als ein ausgewachsener Neuntklässler. Ein Coach, der verschwindet statt Kilos zu erben, das gab es in dieser Disziplin noch nie. In Kilo Veritas."
    },
    {
      date: "2026-12-17",
      typ: "waage",
      title: "Bestwert ohne Beinarbeit",
      text: "Am Montag wurde nicht gelaufen. Die meisten hatten gute Gründe, einige sogar glaubwürdige. Die Waage hat es trotzdem gut gemeint: El Gordo minus 1,1, neu 152,0. Das ist ein neuer Bestwert und macht 13,3 Kilo seit Start, mitten in der Rahmsaucen-Hochsaison.\n\nRocket-Man hält die Linie bis aufs Gramm genau, plus 0,1 auf 145,8. Coach Lars schweigt weiter, bei der Redaktion verhärtet sich die Vermutung, dass er erst wieder redet, wenn er über 80 kg ist. In Kilo Veritas."
    },
    {
      date: "2026-12-21",
      typ: "lauf",
      title: "Vom Mond verpfiffen",
      text: "21. Dezember, die längste Nacht des Jahres. Für El Gordo der ideale Lauftermin, denn beim Laufen will er vor allem eines: nicht gesehen werden. Zeugen aus den eigenen Reihen gab es keine, er war wieder mal allein am Start.\n\nNur der Mond spielte nicht mit. Er schien hell genug, dass der Dicke den Weg sah, und leider auch hell genug, dass der Weg den Dicken sah. Sonst gibt es nichts zu berichten: die langweilige, pfeifengerade Lehnwäldli-Runde, moderat kalt, keine Zwischenfälle. Die Redaktion hat sie trotzdem gezählt: plus 4,02 km, total 117,42. In Kilo Veritas."
    }
  ]
};
