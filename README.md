# Squirrel Rush
## Installation

Mit Node.js im Projektordner `node server.cjs` starten und http://127.0.0.1:8173/ in Edge oder Chrome öffnen. Im Browsermenü die App installieren. Beim ersten Besuch warten, bis der Service Worker die Dateien gespeichert hat. Danach lässt sich das Spiel offline starten. Ein Doppelklick auf die HTML-Datei startet nur das Spiel.

Für Smartphones die HTML-Dateien, sw.js, manifest.webmanifest und alle drei PNGs gemeinsam per HTTPS bereitstellen. Auf dem iPhone in Safari über „Teilen“ und „Zum Home-Bildschirm“ hinzufügen.

Bei Änderungen am Spiel die Versionsnummer in sw.js erhöhen. Nach dem Update alle Spielfenster schließen und erneut öffnen.
