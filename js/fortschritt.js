// Fortschritt je Werkzeug - von Hand gepflegt (subjektive Einschätzung,
// nicht aus der Commit-Historie ableitbar). Bei Bedarf hier anpassen.
// WICHTIG (Vorgabe des Nutzers): 100% erst eintragen, wenn der Nutzer
// ausdrücklich sagt, dass ein Werkzeug fertig ist - nie eigenständig auf
// 100% setzen, auch wenn eine Funktion bereits vollständig implementiert
// und verifiziert wirkt.
const PROGRESS = [
  { label: 'Inzuchtprüfer', percent: 100 },
  { label: 'Turnierplaner', percent: 100 },
  { label: 'LP-Prognose', percent: 100 },
  { label: 'Zuchtbuch / Aussortierhilfe', percent: 87 },
  { label: 'Fohlen-Tracker', percent: 85 },
  { label: 'Verpaarungsratgeber', percent: 90 },
  { label: 'Verwandtschaftsmatrix', percent: 92 },
  { label: 'Fohlenprüfung', percent: 87 },
];

// Art der Änderung: 'feature' (neue Funktion), 'update' (Änderung an
// Bestehendem), 'bugfix' (Fehlerbehebung) - bestimmt Farbe und Label.
const TYPE_META = {
  feature: { label: 'Neu', color: 'var(--accent)' },
  update: { label: 'Update', color: 'var(--info)' },
  bugfix: { label: 'Bugfix', color: 'var(--warning)' },
};

// Änderungsverlauf - von Hand gepflegt, in einfacher Sprache. Bei jeder
// neuen Änderung oben (oder irgendwo, die Sortierung erfolgt automatisch
// nach Datum) einen neuen Eintrag ergänzen. "date" im ISO-Format
// (lokale Zeit, kein Zeitzonen-Suffix).
const CHANGELOG = [
  {
    date: '2026-12-15T09:00', type: 'bugfix', title: 'Rasselos: Häkchenliste zeigt nur noch Rassen',
    points: [
      'Bei einigen Pferden standen die Rasseanteile ohne Komma hintereinander - dadurch tauchten Einträge mit Prozentzahlen in der Liste auf, und diese Pferde wurden beim Filtern nach erlaubten Rassen nicht richtig erkannt',
    ],
  },
  {
    date: '2026-12-14T18:00', type: 'update', title: 'Zuchtplaner-Vorlagen: erlaubte Rassen bei Rasselos',
    points: [
      'In den Einstellungen der Pferdedatenbank lässt sich bei einer Vorlage jetzt angeben, welche Rassen im Mix eines Rasselosen vorkommen dürfen',
      'Bugfix: kam keine der erlaubten Rassen unter den Kandidaten vor, wurden fälschlich alle Rasselosen angezeigt',
    ],
  },
  {
    date: '2026-12-14T17:00', type: 'feature', title: 'Zuchtplaner: Farbwünsche mit "und/oder"',
    points: [
      'Neue vierte Stufe bei den Farbwünschen (3. Klick, ±): der Kandidat braucht mindestens eine der so markierten Farben - z. B. Silver oder Champagne oder beides',
      'Die anderen Stufen bleiben: ✓ muss die Farbe haben, ✕ darf sie nicht haben; alles lässt sich kombinieren und in Vorlagen speichern',
    ],
  },
  {
    date: '2026-12-14T16:00', type: 'feature', title: 'Zuchtplaner: Farbwunsch "Scheckung"',
    points: [
      'Neuer Farbwunsch "Scheckung" - trifft auf Overo, Tobiano, Sabino, Splashed White oder Pinto zu, egal in welcher Kombination (2. Klick = ausschließen); auch in den Vorlagen wählbar',
      'Farbwünsche Tobiano und Sabino erkennen jetzt auch von Hand bestätigte Gene',
    ],
  },
  {
    date: '2026-12-14T12:00', type: 'feature', title: 'Zuchtplaner: Vorlagen und freie Partner-Rassenwahl',
    points: [
      'Verpaarungsratgeber: alle Partner-Rassen lassen sich an- und abwählen (auch die Rasse des gewählten Pferds), dazu "Alle anwählen" / "Alle abwählen"',
      'Vorlagen für Partner-Rassen, Schwerpunkt, Sortierung, Farbwünsche, Schlagwörter und Besitzer: im Zuchtplaner auswählen und speichern, in den Einstellungen der Pferdedatenbank anlegen, bearbeiten, löschen und eine Standard-Vorlage festlegen (nur mit Anmeldung)',
      'Die Auswahllisten für Rassen und Schlagwörter bleiben beim Anklicken jetzt offen',
    ],
  },
  {
    date: '2026-09-29T20:00', type: 'feature', title: 'Zuchtplaner: Farben und Schlagwörter ausschließen, erlaubte Rassen bei Rasselos',
    points: [
      'Farbwünsche im Verpaarungsratgeber: ein zweiter Klick auf eine Farbe schließt sie aus (rotes ✕) - Kandidaten, die diese Farbe selbst tragen, fallen aus der Liste. Ein dritter Klick hebt es wieder auf, Wünsche und Ausschlüsse lassen sich kombinieren',
      'Schlagwörter-Filter (überall, auch im Fohlen-Tracker) funktioniert jetzt genauso: erster Klick = nur diese Schlagwörter, zweiter Klick = ausschließen, dritter = neutral',
      'Rassen-Filter (überall): auch Rassen lassen sich ausschließen - erster Klick = nur diese Rasse, zweiter Klick = ausschließen (rotes ✕), dritter = neutral, kombinierbar mit eingeschlossenen Rassen',
      'Rasse "Rasselos" im Rassen-Filter des Zuchtplaners: zusätzlich zum Reinrassigkeits-Schwellenwert lassen sich die erlaubten Rassen im Mix anhaken - es bleiben nur Rasselose, deren Mischung ausschließlich aus diesen Rassen besteht (Pferde ohne erfasste Rasseanteile fallen dann raus)',
    ],
  },
  {
    date: '2026-08-15T18:00', type: 'feature', title: 'Schlagwörter-Filter überall, alle Tabellen sortierbar, Fohlen-Tracker mit Top-20-Reiter',
    points: [
      'Neuer Schlagwörter-Filter (dieselbe feste Liste wie in der Pferdedatenbank: Verkauf/Reserviert/Bleibt/GBH/LastFoal/??? plus "Kein Schlagwort") überall dort ergänzt, wo bisher schon ein Rassen-Filter stand - Zuchtbuch, Fohlen-Tracker (beide Reiter), Fohlenprüfung, Turnierplaner, Zuchtplaner (Stute/Hengst/Verpaarungsratgeber-Kandidaten) und Verwandtschaftsmatrix (Einzelansicht + Matrix-Zeilen/-Spalten getrennt). Dabei nebenbei die in MDR-Planer stehengebliebene, veraltete Schlagwort-Liste (fehlte "LastFoal"/"???") synchronisiert',
      'Alle Tabellenüberschriften sind jetzt per Klick sortierbar (vorher fehlte das bei Genetik/EKH/Beziehung/Name in mehreren Tabellen sowie komplett bei den Fohlen-Tracker-Unter- und Top-Listen) - Ausnahme bleiben reine Aktionsspalten ohne Datenwert (Schlagwort-Button, Auf-/Zuklapp-Pfeil)',
      'Tabellenbreite orientiert sich jetzt am tatsächlichen Inhalt statt an einer festen Mindestbreite - schmale Tabellen (z. B. Farbvergleich) nehmen nicht mehr unnötig Platz ein',
      'Zuchtbuch: neues Freitextfeld "Fremdes Pferd" für datenbankfremde Pferde (wie bisher schon bei Zuchtplaner/Verwandtschaftsmatrix), neue Aussage "Verwandt mit X Pferden im Bestand, davon Y auf Inzuchtniveau" plus der wiederhergestellte Ø-Verwandtschaftsgrad-Wert, Spalte "Name" steht jetzt vor "Beziehung", Aussortierhilfe aus der Navigation entfernt (Abschnitt bleibt Teil der Zuchtbuch-Seite)',
      'Fohlen-Tracker: die bisherige Liste unterhalb der Übersicht ist jetzt ein eigener Reiter "Top 20 - meiste Fohlen" (vorher Top 10, jetzt mit eigenem Schlagwörter-Filter) - die Haupttabelle zeigt standardmäßig nur Pferde mit ZZL',
      'Nebenbei einen veralteten Link von der Fohlenprüfung zum Zuchtbuch korrigiert (zeigte noch auf die alte Reiter-URL)',
    ],
  },
  {
    date: '2026-08-15T14:00', type: 'feature', title: 'Zuchtbuch und Aussortierhilfe zusammengelegt, Fohlen-Tracker neu aufgebaut',
    points: [
      'Zuchtbuch und Aussortierhilfe drehen sich um dieselbe Frage ("sollte dieses Pferd in der Zucht bleiben?") - stehen jetzt auf einer gemeinsamen Seite mit einer Pferdeauswahl statt zwei getrennter Seiten/Reiter. Zuchtplaner, Turnierplaner, Fohlenprüfung, Fohlen-Tracker und Verwandtschaftsmatrix bleiben eigenständige, separate Seiten',
      'Neu: Ø-Vergleich (bisher nur in der Pferdedatenbank) - Umschalter oben auf der Zuchtbuch/Aussortierhilfe-Seite. Standardmäßig sind GP/Ext/Ext%/Int gegen die eigenen Werte des ausgewählten Pferds eingefärbt; "Ø-Vergleich anzeigen" ERSETZT das durch eine Einfärbung gegen den Durchschnitt aller geladenen Pferde (grün/türkis/rot je nach persönlicher Toleranz aus den Einstellungen der Pferdedatenbank)',
      'Neu: Schlagwort-Vorschlag jetzt auch pro Zeile in der Zuchtbuch-Verwandtschaftstabelle (vorher nur auf der Zusammenfassungskarte)',
      'Fohlen-Tracker inhaltlich neu aufgebaut: eine filterbare Tabelle mit Spalten HF/SF (Hengst-/Stutfohlen) sowie "Verwandte" (weit: irgendein gemeinsamer Name im 14-Ahnen-Stammbaum) und "Inzucht" (eng: Name doppelt im sichtbaren Stammbaum eines hypothetischen gemeinsamen Fohlens, dieselbe Definition wie die Inzuchtprüfung im Zuchtplaner) - jede Zeile aufklappbar zu den eigenen Fohlen. Die bisherige Top-10-Liste bleibt darunter unverändert bestehen',
      'Dabei außerdem eine kaputte, paarweise "Verwandtschaftsgrad"-Spalte aus der Aussortierhilfe entfernt (rief eine nicht mehr existierende Funktion auf)',
      'Erste Version - Rückmeldung erwünscht, insbesondere zur neuen Verwandten-Zählung im Fohlen-Tracker',
    ],
  },
  {
    date: '2026-08-13T13:30', type: 'update', title: 'Verwandtschaftsgrad: F-Vorfahre-Korrektur + neuer Ø-Wert gegen die gesamte Rasse',
    points: [
      'Die COI-Formel berücksichtigt jetzt auch den eigenen Inzuchtkoeffizienten jedes gemeinsamen Vorfahren (rekursiv aus dessen eigener Eltern-Verwandtschaft berechnet) - vorher wurde dieser Korrekturfaktor wie 0 behandelt. Ist ein gemeinsamer Vorfahre selbst schon eingezüchtet, fällt der Verwandtschaftsgrad jetzt entsprechend höher aus als vorher',
      'Neuer, separater Wert "Ø Verwandtschaftsgrad zu allen [Rasse]-Pferden im Bestand" - der Durchschnitt gegen WIRKLICH ALLE anderen Pferde derselben Rasse in der Datenbank (nicht nur die paarweisen Vergleiche/Filterauswahl), zeigt in der Verwandtschaftsmatrix-Einzelansicht sowie in der Werte-Zeile von Fohlenprüfung/Aussortierhilfe',
      'Mit Node-Unittests (Vollgeschwister 25%, Halbgeschwister 12,5%, Eltern-Kind 25%, sowie ein Fall mit einem selbst eingezüchteten gemeinsamen Vorfahren) und live gegen echte Datenbank-Pferde verifiziert',
    ],
  },
  {
    date: '2026-08-13T12:00', type: 'feature', title: 'Verwandtschaftsgrad (Inzuchtkoeffizient in %) in Verwandtschaftsmatrix, Fohlenprüfung und Aussortierhilfe',
    points: [
      'Neu berechneter, echter Verwandtschaftsgrad in Prozent (Inzuchtkoeffizient eines hypothetischen gemeinsamen Fohlens, Wright\'sche Pfad-Methode) zusätzlich zur bisherigen roten/grünen Ja-Nein-Einordnung - Vorbild war die entsprechende Berechnung im separaten HorseReality-Datenbank-Projekt (js/pedigree.js)',
      'Anders als die bisherige Prüfung (nur die 14 sichtbaren Stammbaum-Plätze: Eltern/Großeltern/Urgroßeltern) verkettet die neue Berechnung Vorfahren-Namen über den GESAMTEN Bestand hinweg, soweit sie sich auf andere gespeicherte Pferde auflösen lassen (bis zu 10 Generationen tief) - findet dadurch auch weiter zurückliegende gemeinsame Vorfahren',
      'Verwandtschaftsmatrix: jede Zelle zeigt jetzt den COI% statt eines bloßen "✕", neue sortierbare Spalte "Ø Verwandtschaftsgrad" (Mittelwert über alle verwandten Spalten-Pferde einer Zeile), Einzelansicht ("Pferd nachschlagen") hat eine neue Spalte "Verwandtschaftsgrad"',
      'Fohlenprüfung: neue Spalte "Verwandtschaftsgrad" in der Werte-Vergleichstabelle (Fohlen gegen Vater/Mutter/Geschwister)',
      'Aussortierhilfe: dieselbe neue Spalte in der Werte-Vergleichstabelle (Elternteil gegen seine eigenen Fohlen)',
      'Die alte rote/grüne Einordnung (Inzucht-Gefahr bei einem gemeinsamen Fohlen ja/nein) bleibt unverändert bestehen, der Prozentwert ergänzt sie nur',
    ],
  },
  {
    date: '2026-08-10T11:20', type: 'feature', title: 'Neues Werkzeug: Fohlenprüfung + Aussortierhilfe',
    points: [
      'Ein Pferd auswählen und über zwei Reiter betrachten: "Fohlenprüfung" (als Fohlen) und "Aussortierhilfe" (als Elternteil) - dieselbe Auswahl gilt für beide, direkter Einstieg über die Startseiten-Karten',
      'Fohlenprüfung: Werte-Vergleich (GP/Ext/Ext%/Int) mit Vater, Mutter und allen Voll-/Halbgeschwistern, grün/rot/gelb eingefärbt je nachdem ob besser/schlechter/gleich wie das Fohlen',
      'Fohlenprüfung: Farbvergleich für 9 "Sondergene" (Champagne, Silver, Pearl, Flaxen, Cream, Tobiano, Splashed, Sabino, Overo) - zeigt, welche davon beim Fohlen vorhandenen Merkmale sich auf Vater und/oder Mutter zurückführen lassen',
      'Fohlenprüfung: Turnierwerte (alle 28 Disziplinen) + LP-Prognose für das Fohlen selbst, exakt dieselbe Berechnung wie im Turnierplaner',
      'Aussortierhilfe: eigene Fohlenanzahl, Werte-Vergleich aller Fohlen mit dem Elternteil (dieselbe Grün/Rot/Gelb-Einfärbung, hier bezogen auf das Elternteil), und wie viele Fohlen noch beim aktuellen Besitzer des Elternteils sind',
      'Erste Version - Rückmeldung erwünscht, insbesondere zur Farbvergleich-Logik (Locus-Ebene, keine exakte Allel-für-Allel-Zuordnung)',
    ],
  },
  {
    date: '2026-08-04T13:00', type: 'feature', title: 'Login-Status in MDR-Planer + Schlagwort-Vorschlag nur für eingeloggte Nutzer',
    points: [
      'MDR-Planer und die Pferdedatenbank laufen unter derselben Domain (nawira4330.github.io, nur andere Unterpfade) - eine dort bestehende eingeloggte Session wird jetzt bewusst erkannt und oben in der Kopfzeile angezeigt ("Angemeldet als: E-Mail" bzw. "Angemeldet als: Gast"). MDR-Planer selbst hat weiterhin kein eigenes Login',
      '"Schlagwort vorschlagen" (Zuchtbuch/Fohlen-Tracker/Verwandtschaftsmatrix) ist jetzt nur für eingeloggte Nutzer sichtbar und nutzbar - ohne Login erscheint statt des Buttons nur ein Hinweistext',
      'Grund: der ursprünglich anonyme Insert schlug fehl, sobald man im selben Browser gleichzeitig in der Pferdedatenbank eingeloggt war ("new row violates row-level security policy") - jetzt richtet sich die Berechtigung nach dem echten Login-Status statt dagegen anzulaufen',
      'Der bestehende "Decksprung nutzen"-Button bleibt bewusst weiterhin auch ohne Login nutzbar (unverändert) - zusätzlich jetzt auch für eingeloggte Nutzer freigeschaltet, falls man beides gleichzeitig nutzt',
      'Mit simuliertem Gast- und Login-Zustand verifiziert (Hinweistext bzw. Formular korrekt je nach Status)',
    ],
  },
  {
    date: '2026-08-04T10:00', type: 'feature', title: 'Schlagwort-Vorschläge aus Zuchtbuch, Fohlen-Tracker und Verwandtschaftsmatrix',
    points: [
      'Neuer Button "Schlagwort vorschlagen" beim jeweils angezeigten Pferd - eines der 5 festen Schlagwörter (Verkauf, Reserviert, Bleibt, Zuchttier, Gnadenbrot) plus optionaler Zusatztext auswählen und abschicken',
      'Trägt den Vorschlag in die neue Tabelle "tag_suggestions" der Pferdedatenbank ein - wird dort manuell geprüft und auf das Pferd übernommen oder verworfen, MDR-Planer selbst ändert nichts direkt',
      'Bei per Freitext eingelesenen (datenbankfremden) Pferden erscheint der Button bewusst nicht - dafür fehlt die nötige Pferde-ID',
    ],
  },
  {
    date: '2026-07-31T09:00', type: 'bugfix', title: 'Genetik-Ableitung bei ungetesteten Pferden stark erweitert und korrigiert',
    points: [
      'Bei nicht getesteten Pferden leitet das Tool bekannte Gene aus dem Fellfarbe-Namen ab - viele Basisfarbe+Verdünnung-Namen fehlten bisher komplett: Silver, Amber, Gold, Sable, Classic, Grulla, Wildbay, Sealbrown/Brown, Bay, Buckskin, Perlino, Cremello, Dunskin, Dunalino, Palomino, Apricot, Tovero u.v.m. sowie diverse 3-4-Wort-Kombinationen (z.B. "Amber Dun Cream")',
      'Betraf u.a. genau den gemeldeten Fall "Amber" (fehlende Champagne-Erkennung) sowie alle Kinder von Pferden mit ähnlichen Namen - wirkt sich auf die Genetik-Spalte (Zuchtbuch, Zuchtplaner, Turnierplaner) UND auf die Farbwünsche-Filterung im Verpaarungsratgeber aus (dort bisher ein echter Funktionsfehler: ungetestete Wunschfarben wurden oft gar nicht gefunden)',
      'Dabei auch eine Übergenauigkeit entdeckt und entfernt: frühere Testversion behauptete für Bay/Sealbrown/Wildbay/Buckskin/Perlino/Dunskin/Amber/Sable/Classic ein festes Agouti-Allel (z.B. immer "A1" bei Amber) - das stimmte bei echten getesteten Pferden oft nicht (A1/At/Ap sind austauschbar). Jetzt bewusst nur noch Extension abgeleitet, nie ein konkretes Agouti-Allel',
      'Ebenfalls berücksichtigt: der Anzeigename des Pferds selbst (nicht nur Fellfarbe/Notiz)',
      'Gegen alle 648 vollständig getesteten Pferde der echten Datenbank verifiziert - 0 Widersprüche zwischen abgeleiteten und echten Werten',
    ],
  },
  {
    date: '2026-07-29T11:00', type: 'feature', title: 'Verwandtschaftsmatrix: Top-Beschränkung nach Sortierung + Hengste↔Stuten',
    points: [
      'Beschränkung ("1.-30." usw.) bedeutet bei Sortierung nach "Anzahl"/"Inzucht" jetzt die Top-Werte aus ALLEN gefilterten Zeilen-Pferden statt der alphabetisch ersten 30 - z.B. zeigt "1.-30." bei Sortierung nach Inzucht die 30 Pferde mit der höchsten Inzuchtzahl',
      'Neuer Vergleich "Hengste ↔ Stuten" (zusätzlich zu Stuten↔Hengste) - Zeilen und Spalten vertauscht',
    ],
  },
  {
    date: '2026-07-29T10:00', type: 'feature', title: 'Verwandtschaftsmatrix: Filter und Sortierung nach Inzucht-Gefahr',
    points: [
      'Neuer Filter „Bei Verpaarung (Fohlen)“: Alle / Nur mit Inzucht-Gefahr / Nur ohne Inzucht-Gefahr - blendet die jeweils anderen Zellen-Markierungen aus, ohne die Zeilen/Spalten-Auswahl selbst zu verändern',
      '„Anzahl“ und „Inzucht“ jetzt zwei eigene, unabhängig sortierbare Spalten (vorher eine kombinierte Spalte) - so lässt sich z.B. gezielt nach der meisten Inzucht-Gefahr sortieren',
    ],
  },
  {
    date: '2026-07-29T09:00', type: 'bugfix', title: 'Stammbaum von per Freitext eingelesenen Pferden war um 1 verschoben',
    points: [
      'Der Kopiertext wiederholt direkt unter "Stammbaum" noch einmal die eigene Kopfzeile des Pferds (Name, Rasse, Potenzial), bevor die echten Vorfahren folgen - dieser Wiederholungs-Eintrag wurde bisher nicht erkannt und fälschlich als erster "Vorfahre" mitgezählt',
      'Dadurch rutschten alle Positionen um 1 (aus dem echten Vater wurde ein "Vorfahre" des Pferds selbst) und der jeweils letzte echte Vorfahre fiel unter den Tisch (nur 14 Plätze insgesamt)',
      'Betraf u.a. "Fremder Hengst" in der Inzuchtprüfung und "Datenbankfremdes Pferd" in der Verwandtschaftsmatrix - konnte dort fälschlich Inzucht anzeigen (weil das Pferd sich selbst als eigenen Vorfahren "traf") oder eine echte Verwandtschaft übersehen',
      'Jetzt korrekt erkannt und entfernt, mit zwei realen Beispiel-Pferden verifiziert',
    ],
  },
  {
    date: '2026-07-28T15:00', type: 'feature', title: 'Verwandtschaftsmatrix: Inzucht-Gefahr farblich unterschieden',
    points: [
      'Verwandte Zellen in der Matrix sind jetzt rot (würde bei Verpaarung echte Inzucht im gemeinsamen Fohlen verursachen) oder grün (verwandt, aber der gemeinsame Vorfahre liegt zu weit zurück, um im sichtbaren Fohlen-Stammbaum aufzutauchen) - geprüft mit derselben Logik wie die Inzuchtprüfung im Zuchtplaner',
      '"Anzahl"-Spalte zeigt zusätzlich in Klammern, wie viele der verwandten Pferde davon eine echte Inzucht-Gefahr wären',
      'Dieselbe Unterscheidung jetzt auch bei „Einzelnes Pferd nachschlagen“: neue Spalte „Bei Verpaarung“ pro gefundenem Verwandten, plus Inzucht-Anzahl in Klammern in der Überschrift',
    ],
  },
  {
    date: '2026-07-28T14:00', type: 'feature', title: 'Zuchtbuch: Verwandten-Zusammenfassung erweitert',
    points: [
      'Zusammenfassung über der Verwandtschaftsübersicht zählt Enkelkinder jetzt einzeln, statt sie mit "Sonstige Verwandte" zu vermischen',
      '"Weitere Verwandtschaft" (bei "Alle Verwandtschaft") zeigt jetzt zusätzlich, wo genau sich der gemeinsame Vorfahre im Stammbaum beider Pferde befindet, z.B. bei diesem Pferd Großeltern, beim gefundenen Pferd Urgroßeltern',
    ],
  },
  {
    date: '2026-07-28T13:00', type: 'bugfix', title: 'Erbkrankheiten-Prüfung erkannte echte Träger bisher nicht',
    points: [
      'Die EKH-Erkennung (Inzuchtprüfung, Verpaarungsratgeber, Zuchtbuch) sowie die LP-Prognose gingen von derselben Groß-/Kleinschreibung wie bei den Farbgenen aus - Erbkrankheiten-Rohwerte folgen aber einem eigenen Format ("NN/NN" = frei, "HE/NN" = Träger, immer großgeschrieben, dazu "Nicht getestet")',
      'Dadurch wurden "Nicht getestet"-Pferde fälschlich als Träger gezählt, während echte Träger (z.B. "JE/NN") komplett übersehen wurden - betraf auch, ob die LP-Prüfung eine ausgeprägte Erbkrankheit korrekt erkennt',
      'Jetzt korrekt anhand des echten NN/XX-Formats geprüft, mit echten Datenbankwerten verifiziert',
      'EKH-Warnung gleichzeitig verbessert: erscheint jetzt schon, wenn NUR EIN Elternteil betroffen ist (gelb), nicht mehr erst wenn beide dieselbe Krankheit tragen - zusätzlich rot, wenn ein Elternteil eine Krankheit bereits ausgeprägt (homozygot) hat',
    ],
  },
  {
    date: '2026-07-28T10:00', type: 'feature', title: 'Verpaarungsratgeber: Kombinierter Ausgleich aus 2 frei wählbaren Kriterien',
    points: [
      'Neue Sortierung "Kombinierter Ausgleich (2 Kriterien)" - kombiniert den Ausgleich-Prozentsatz des Schwerpunkts mit einem frei wählbaren 2. Kriterium (GP/Ext/Ext%/Int)',
      'Gewichtung zwischen beiden Kriterien individuell einstellbar (0-100 %, z.B. 70 % GP / 30 % Ext%)',
      'Bewusst immer nur 2 Kriterien gleichzeitig kombinierbar, nicht mehr',
    ],
  },
  {
    date: '2026-07-27T18:00', type: 'feature', title: 'Verpaarungsratgeber: Eigener Ext-Ausgleich (getrennt von Ext%)',
    points: [
      'Schwerpunkt Ext hat beim "Bester Ausgleich" jetzt eine eigene, zweistufige Priorität statt derselben Formel wie Ext%: 1. Merkmale mit eigener Kategorie "In Ordnung"/"Schlecht"/"Miserabel" möglichst stark ausgleichen, 2. bereits "Exzellent"/"Gut" bewertete Merkmale nicht verschlechtern lassen',
      'Die eigene Kategorie je Merkmal wird direkt aus denselben Genort-Daten wie Ext% berechnet (nicht aus dem separaten Beschreibungstext) - dadurch bleiben Ext- und Ext%-Ausgleich auf derselben Datengrundlage, aber mit unterschiedlicher Gewichtung',
      'Ext% selbst bleibt unverändert (weiterhin alle Problem-Genorte gleich gewichtet)',
    ],
  },
  {
    date: '2026-07-27T15:00', type: 'bugfix', title: 'Verpaarungsratgeber: Flaxen-Träger-Erkennung findet mehr Pferde',
    points: [
      'Neu: erkennt Trägerschaft zusätzlich über bekannte eigene NACHKOMMEN - ist ein Fohlen sichtbar Flaxen, müssen beide Eltern zwingend Träger sein (genetisch bewiesen bei einem rezessiven Merkmal), unabhängig davon, ob die eigenen Eltern des Pferds überhaupt erfasst sind (bei vielen Pferden nicht der Fall)',
      'Bewusst weiterhin nur eine Generation weit (Eltern bzw. eigene Fohlen) - bei Großeltern & Co. besteht keine Gewissheit mehr, nur noch eine Wahrscheinlichkeit (50%/25%), das würde fälschlich Nicht-Träger als Träger einstufen',
      'Ergebnis mit echten Daten verifiziert: von 5 auf 12 erkannte Hengst-Träger, von 16 auf 23 erkannte Stuten-Träger',
    ],
  },
  {
    date: '2026-07-27T11:00', type: 'feature', title: 'Verpaarungsratgeber: Ausgleich-Sortierung jetzt auch für GP und Int, Top 20 statt Top 10',
    points: [
      '"Bester Ausgleich der Stuten-/Hengst-Schwächen" gibt es jetzt für alle vier Schwerpunkte (vorher nur Ext%) - zählt gezielt, wie viele der eigenen unterdurchschnittlichen Werte des Ausgangspferds ein Kandidat ausgleicht',
      'Grund: bei "Bester Best Case" gewinnt bei GP und Ext% praktisch immer derselbe, individuell stärkste Kandidat, unabhängig von der gewählten Stute/dem gewählten Hengst - die Ausgleich-Sortierung liefert dagegen eine wirklich ausgangspferd-abhängige Rangfolge',
      'Trefferliste von Top 10 auf Top 20 erweitert - mehr Auswahl auf einen Blick',
      'Bugfix: bei Richtung "Hengst → beste Stuten" aktualisierte sich die Trefferliste nicht, wenn per Dropdown ein anderer Hengst gewählt wurde (blieb auf dem vorherigen stehen)',
    ],
  },
  {
    date: '2026-07-25T15:00', type: 'feature', title: 'Neues Werkzeug: Fohlen-Tracker',
    points: [
      'Fohlenanzahl eines Pferds mit ZZL nachschlagen (mit Besitzer-Filter für die Suche) - Anzahl plus Liste aller gefundenen Fohlen',
      'Top 10 der Pferde mit den meisten Fohlen, filterbar nach Besitzer, Geschlecht und Rasse',
      'Jede Top-10-Zeile per Klick aufklappbar: Fohlenliste mit Name, Rasse, Geschlecht, GP/Ext/Ext%/Int, ZZL, Farbe und Besitzer',
    ],
  },
  {
    date: '2026-07-19T12:00', type: 'feature', title: 'Neues Werkzeug: Verwandtschaftsmatrix',
    points: [
      'Einzelnes Pferd nachschlagen: alle verwandten Pferde mit gemeinsamem Namen und Position im Stammbaum (Elternteil/Großeltern/Urgroßeltern) bei beiden Pferden',
      'Matrix-Ansicht über viele Pferde gleichzeitig (Stuten↔Hengste, Stuten↔Stuten, Hengste↔Hengste), filterbar nach Besitzer, Rasse und ZZL, mit "Anzahl"-Spalte je Pferd',
    ],
  },
  {
    date: '2026-07-13T20:15', type: 'feature', title: 'Decksprung-Button speichert echt im Verpaarungs-Log',
    points: [
      '"Decksprung nutzen" in Inzuchtprüfung und Verpaarungsratgeber trägt die Anpaarung jetzt direkt in das Verpaarungs-Log der Pferdedatenbank ein',
      'Kein Login nötig - der Eintrag lässt sich später dort mit Datum, "Fohlen behalten?" und Notizen ergänzen',
    ],
  },
  {
    date: '2026-07-13T10:20', type: 'feature', title: 'Neues Werkzeug: Zuchtbuch',
    points: [
      'Zu einem beliebigen Pferd alle im Stammbaum auffindbaren Verwandten anzeigen: Eltern, Geschwister, Nachkommen über alle Generationen',
      'Übersichtstabelle mit denselben Werten wie in der Pferdedatenbank, sortierbar',
      'Wenn beide Eltern bekannt sind: Vergleich der Fohlen-Vorhersage (GP/Int) mit den tatsächlichen Werten',
    ],
  },
  {
    date: '2026-07-13T10:00', type: 'feature', title: 'Datenbank-Schätzung als dritter Wert bei der Fohlen-Vorhersage',
    points: [
      'Neben Best Case und Worst Case jetzt zusätzlich eine realistischere Schätzung, berechnet aus echten Eltern-Fohlen-Paaren in der Datenbank',
      'Wird automatisch genauer, je mehr Fohlen eingetragen werden',
      '"Decksprung nutzen"-Button als Vorschau ergänzt (noch ohne Funktion, kommt später)',
    ],
  },
  {
    date: '2026-07-13T09:40', type: 'update', title: 'Verpaarungsratgeber: Sortierung wählbar, Interieur-Vorhersage überarbeitet',
    points: [
      'Ergebnisse lassen sich jetzt nach bestem Best Case, bestem Worst Case oder kleinster/größter Schwankungsbreite sortieren',
      'Interieur-Vorhersage folgt jetzt einer klareren Tabelle statt einer groben Schätzung',
    ],
  },
  {
    date: '2026-07-13T09:20', type: 'update', title: 'Startseite übersichtlicher',
    points: [
      'Verpaarungsratgeber und Zuchtbuch haben jetzt eigene Karten mit Direktlink',
      'Jede Karte hat eine kurze, einklappbare Anleitung',
    ],
  },
  {
    date: '2026-07-13T09:00', type: 'bugfix', title: 'Kleinere Bedienbarkeits-Verbesserungen',
    points: [
      'Klick in ein Suchfeld öffnet die Auswahl wieder und markiert den bisherigen Text - kein manuelles Löschen mehr nötig',
      '"Fremder Hengst"-Feld in der Inzuchtprüfung ist jetzt standardmäßig eingeklappt',
    ],
  },
  {
    date: '2026-07-12T21:15', type: 'feature', title: '"Beste Hengstauswahl" wird zum Verpaarungsratgeber',
    points: [
      'Stute wählen und die Top 10 passenden Hengste sehen, mit wählbarem Schwerpunkt (GP, Ext, Ext%, Int)',
      'Optionale Farbwünsche-Auswahl (Overo, Tobiano, Roan, Champagne, ...)',
      'Echte Fohlen-Vorhersage (Best-/Worst-Case) statt nur der Ist-Werte des Hengstes - basiert bei Ext/Ext% auf dem echten Gencode, bei GP auf den echten Grundlagen-/Gangarten-/Disziplin-Werten',
      'Weiterhin: keine Anzeige bei Inzucht oder möglichem doppeltem Overo',
    ],
  },
  {
    date: '2026-07-12T19:36', type: 'feature', title: 'Turniertabelle im Handyformat',
    points: ['Zeigt auf schmalen Bildschirmen jede Disziplin als eigene Karte statt einer breiten Tabelle', 'Kein seitliches Scrollen mehr nötig'],
  },
  {
    date: '2026-07-12T08:28', type: 'bugfix', title: 'Handylayout repariert',
    points: ['Menüleiste lief auf schmalen Bildschirmen über den Rand hinaus - umbricht jetzt korrekt', 'Alle Seiten auf Handy-Breite geprüft'],
  },
  {
    date: '2026-07-12T00:18', type: 'update', title: 'Änderungsverlauf übersichtlicher',
    points: ['Einträge jetzt farbig nach Art markiert: Neu / Update / Bugfix', 'Kürzere, einfachere Beschreibungen statt technischer Details'],
  },
  {
    date: '2026-07-11T23:22', type: 'feature', title: 'Neue Seite: Fortschritt & Änderungen',
    points: ['Zeigt den Fortschritt der einzelnen Werkzeuge', 'Listet alle bisherigen Änderungen mit Datum auf'],
  },
  {
    date: '2026-07-11T23:06', type: 'update', title: 'Nur Pferde mit ZZL im Zuchtplaner wählbar',
    points: ['Stute und Hengst lassen sich nur noch aus Pferden mit Zuchtzulassung auswählen'],
  },
  {
    date: '2026-07-10T22:54', type: 'feature', title: 'Suche in der Pferde-Auswahl verbessert',
    points: ['Findet jetzt auch Namen, bei denen der Suchtext nicht ganz am Anfang steht'],
  },
  {
    date: '2026-07-10T22:45', type: 'update', title: 'ZZL-Filter im Turnierplaner + klarere Inzucht-Anzeige',
    points: ['Turnierplaner zeigt nur noch Pferde ohne ZZL', 'Zuchtplaner zeigt jetzt deutlich "KEINE Inzucht" (grün) oder "INZUCHT!!!" (rot)'],
  },
  {
    date: '2026-07-10T22:32', type: 'update', title: 'Platzhaltertext beim Fohlen entfernt',
    points: ['"Mögliche Werte des Fohlens" (noch ohne Inhalt) vorerst entfernt'],
  },
  {
    date: '2026-07-10T22:28', type: 'bugfix', title: 'Fehler im Stammbaum behoben',
    points: ['Manche Pferde zeigten einen leeren oder falschen Stammbaum', 'Betraf z.B. die Erkennung von Vater-Tochter-Verpaarungen'],
  },
  {
    date: '2026-07-10T22:13', type: 'feature', title: 'Warnung bei Overo × Overo',
    points: ['Neue Warnung, wenn sowohl Stute als auch Hengst Overo tragen'],
  },
  {
    date: '2026-07-10T22:12', type: 'bugfix', title: '"Unbekannt" löste fälschlich Inzucht-Alarm aus',
    points: ['"Unbekannt" im Stammbaum zählt jetzt nicht mehr als Namensdopplung'],
  },
  {
    date: '2026-07-10T20:54', type: 'feature', title: 'Zuchtplaner komplett überarbeitet',
    points: [
      'Zeigt Mutter und Vater sofort nach Auswahl an (nicht erst beide zusammen)',
      'Besitzer-Filter für Stute und Hengst',
      'Fremde Hengste (nicht in der Datenbank) per Freitext möglich',
      'Stammbaum des Fohlens wird angezeigt',
    ],
  },
  {
    date: '2026-07-10T16:53', type: 'feature', title: 'Besitzer-Filter im Turnierplaner',
    points: ['Pferde lassen sich jetzt nach Besitzer filtern'],
  },
  {
    date: '2026-07-10T16:49', type: 'update', title: 'Erklärtext im Turnierplaner entfernt',
    points: [],
  },
  {
    date: '2026-07-10T16:47', type: 'update', title: 'Turnierplaner-Tabs umbenannt',
    points: ['"Pferd aus Datenbank" heißt jetzt "Pferd aus ZG"', '"Freitext" heißt jetzt "Fremdes Pferd"'],
  },
  {
    date: '2026-07-10T16:42', type: 'bugfix', title: 'Ext und Ext% wurden vermischt',
    points: ['Werden jetzt korrekt als zwei getrennte Werte angezeigt'],
  },
  {
    date: '2026-07-10T16:38', type: 'bugfix', title: 'LP-Prüfung genauer',
    points: ['Nur noch die Hauptdisziplin zählt, nicht alle 28 Disziplinen', 'Nur die 4 normalen Gangarten zählen, nicht die Gangpferd-Gangarten'],
  },
  {
    date: '2026-07-10T16:33', type: 'bugfix', title: 'Handy-Texte werden jetzt richtig gelesen',
    points: ['Kopierter Text von der Handy-Ansicht des Spiels wird jetzt korrekt erkannt'],
  },
  {
    date: '2026-07-10T16:23', type: 'feature', title: 'Leistungsprüfung (LP) eingeführt',
    points: ['"Prämierung" heißt jetzt "Leistungsprüfung (LP)" und prüft echte Kriterien', 'GP wird jetzt zusätzlich oben angezeigt'],
  },
  {
    date: '2026-07-10T16:13', type: 'bugfix', title: 'Punkte-Formel korrigiert',
    points: ['Anhand eines echten Pferdes überprüft', 'Fehler bei "Gelassenheit" behoben (zählte an der falschen Stelle)'],
  },
  {
    date: '2026-07-10T16:02', type: 'feature', title: 'Echte Turnierwert-Berechnung',
    points: ['Wert, LK und Interieur werden jetzt nach den echten Spielregeln berechnet (alle 28 Disziplinen)'],
  },
  {
    date: '2026-07-09T12:10', type: 'feature', title: 'Zuchtplaner & Turnierplaner gestartet',
    points: ['Neue, eigene Webseite - getrennt von der Pferdedatenbank', 'Kein Login nötig, nur lesender Zugriff'],
  },
];

document.addEventListener('DOMContentLoaded', () => {
  renderProgress();
  renderChangelog();
});

function renderProgress() {
  const container = document.querySelector('#progress-list');
  container.innerHTML = PROGRESS.map((p) => `
    <div class="progress-item">
      <div class="progress-label">
        <span>${escapeHtml(p.label)}</span>
        <span>${p.percent}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill${p.percent >= 100 ? ' complete' : ''}" style="width:${p.percent}%;"></div>
      </div>
    </div>
  `).join('');
}

function renderChangelog() {
  const container = document.querySelector('#changelog-list');
  if (!CHANGELOG.length) {
    container.innerHTML = '<p class="muted small">Noch keine Änderungen erfasst.</p>';
    return;
  }
  // Neueste Aktualisierung immer ganz oben, unabhängig von der
  // Reihenfolge im Array.
  const sorted = [...CHANGELOG].sort((a, b) => new Date(b.date) - new Date(a.date));
  container.innerHTML = sorted.map(entryHtml).join('');
}

function entryHtml(entry) {
  const meta = TYPE_META[entry.type] || TYPE_META.update;
  const date = new Date(entry.date);
  const dateStr = date.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const timeStr = date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  const pointsHtml = entry.points && entry.points.length
    ? `<ul class="small muted changelog-points">${entry.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>`
    : '';

  return `<div class="changelog-entry ${entry.type}">
    <div class="changelog-date">${dateStr} · ${timeStr} Uhr</div>
    <p class="changelog-title">
      <span class="changelog-badge ${entry.type}">${meta.label}</span>
      <strong>${escapeHtml(entry.title)}</strong>
    </p>
    ${pointsHtml}
  </div>`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}
