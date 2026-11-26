# Kühlschrank-Kochbuch

Eine kleine Rezeptsammlung für die Zutaten, die schon zu Hause sind. Wähle Gemüse, Vorräte und andere Zutaten aus. Die zwölf Gerichte werden danach sortiert, wie viele Zutaten noch fehlen. Bei Gleichstand kommt das schnellere Rezept zuerst.

## Start

`index.html` in einem aktuellen Browser öffnen. Die Seite ist für Computer und Smartphones ausgelegt. Bei Zugriff über GitHub Pages wird die Auswahl im jeweiligen Browser gespeichert.

## Funktionen

- Zutaten nach Gemüse, Vorrat, Kühlschrank und Tiefkühlfach auswählen. Die aktuelle Auswahl bleibt beim Wechsel der Lebensmittelgruppe sichtbar.
- Alle Rezepte, sofort kochbare Rezepte oder Rezepte mit höchstens zwei fehlenden Zutaten anzeigen.
- Für jedes Gericht die Zutatenmengen für zwei Portionen und die Zubereitung öffnen.

Öl, Salz, Pfeffer und Wasser zählen zu den Grundzutaten. Die Auswahl prüft, ob eine Zutat vorhanden ist. Die nötige Menge steht im Rezept.

## Projektstruktur

`recipes.js` enthält die Zutaten und Rezepte, `matcher.js` die Filter- und Sortierlogik und `app.js` die Bedienung. Das Titelbild in `gurkenbrote.jpg` wurde mit ImageGen erstellt und öffnet das passende Rezept.

Die Auswahl, Filter und Rezeptdetails können mit der Tastatur bedient werden. Die Seite berücksichtigt die Einstellung für reduzierte Bewegung.

Tests mit Node.js 22 oder neuer ausführen. Im Projektordner `node --test matcher.test.cjs` eingeben.

Für GitHub Pages alle Projektdateien in das Stammverzeichnis eines Repositorys laden und dieses Verzeichnis als Veröffentlichungsquelle auswählen.

<details>
<summary>ImageGen-Prompt für das Titelbild</summary>

> Use case: photorealistic-natural. Asset: editorial hero image for a modern German home-cooking website, actual recipe Gurkenbrote mit Feta. Two toasted slices of dark sourdough rye bread on a wide ivory stoneware plate, topped with a thick spread of creamy crumbled feta and plain yogurt and neatly overlapping thin cucumber slices. Cracked black pepper and a few dill fronds as restrained styling around the plate. Warm pale oat stone counter, natural side light entering from the upper right, well-defined soft shadows, olive cucumber green, deep rye toast brown, ivory ceramics. Sophisticated contemporary German food-magazine photography, highly appetizing and true to ingredients. Nearly overhead 3:2 horizontal composition, both slices clearly seen, plate slightly center-right with some relaxed negative space around its edges for responsive cropped display. No typography, no people, no watermarks.

</details>
