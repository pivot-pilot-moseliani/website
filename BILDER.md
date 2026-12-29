# Bilder und Video für die Webseite

So geht's: Bild mit dem Prompt erzeugen, unter dem angegebenen Namen in `src/assets/bilder/` ablegen
(`.png`, `.jpg` oder `.webp`), fertig. Der Platzhalter verschwindet von selbst, Astro verkleinert und
komprimiert automatisch.

Damit alles zusammenpasst: alle Prompts in **einem** Chat erzeugen und das erste gelungene Bild als
Stilreferenz mitgeben. Keine Schrift und keine Logos im Bild.

## Team (Hochformat 4:5, 1600 × 2000)

`milo` und `alexander` bitte **echt fotografieren**, nicht generieren. Bei zwei Gründern, die mit Vertrauen
werben, fällt ein KI-Porträt negativ auf.

- Gleicher Ort, gleiches Licht, am besten neben einem großen Fenster ohne direkte Sonne
- Einfarbiger, heller Hintergrund, Kamera auf Augenhöhe, Ausschnitt ab Hüfte
- Handy im Porträtmodus mit 2x oder 3x reicht

### `gruender-zeitung` (Zeitungsartikel auf der Teamseite, Querformat 4:3, 1600 × 1200)
Echtes Foto von euch beiden zusammen, nicht generieren. Beide nah beieinander, Ausschnitt ab Brust, ruhiger Hintergrund.
Farbe ist egal, die Webseite macht das Bild schwarz-weiß. Kräftige Kontraste wirken in der Zeitung am besten.

## Referenzen (Querformat 4:3, 1600 × 1200)

`referenz-1`, `referenz-2`, `referenz-3`: echte Fotos aus den Büros der Kunden, mit deren Freigabe. Bitte nicht
generieren, die Seite soll ja etwas belegen.

## Kundenstimme (Startseite, Hochformat 4:5, 1600 × 2000)

`kundenstimme`: echtes Foto des Kunden, der zitiert wird, mit dessen Freigabe. Nicht generieren. Am besten im eigenen
Büro, Blick in die Kamera, Tageslicht, Kopf und Schultern, quadratisch (1000 × 1000), Gesicht in der Bildmitte. Zitat, Name und Unternehmen stehen in `src/daten.ts` unter `stimme`.

## Hero-Video

Dateien in `src/assets/video/` ablegen:

- `hero.mp4`: H.264, mit Tonspur, 1920 × 1080, möglichst unter 10 MB. Motiv in die Mitte, am Handy werden die Seiten abgeschnitten
- `hero.jpg`: erstes Bild als Standbild, sorgt für schnelles Laden

Am Handy wird das Video auf 4:5 beschnitten. Das Wichtige gehört also in die Bildmitte. Unten links liegt
eine kleine Meldung („Anruf angenommen“), dort nichts Wichtiges zeigen.

Das Video läuft in beiden Startansichten. In der ersten stumm als Schleife, in der zweiten einmal durch, mit Knopf für Ton und Wiederholen.

Bis das Video fertig ist, kann ein Standbild als `hero-video` in `src/assets/bilder/` liegen (16:9, 2400 × 1350):

> Cinematic editorial photograph, 16:9. A real estate agent opens the door of a sunlit, high-ceilinged old-building apartment for a young couple, seen from inside the empty room, main subjects in the centre third. Dust in the light, herringbone parquet, white walls, a hint of blue sky through the window. Anamorphic look, natural colours, soft contrast, realistic, no text, no logos.
