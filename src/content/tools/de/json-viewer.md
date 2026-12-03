---
locale: de
toolId: json-viewer
title: "JSON Viewer online: kostenlos & privat | JSON Bits"
description: "Mit dem JSON Viewer JSON online anzeigen und eine große JSON-Datei öffnen – als virtualisierte Baumansicht mit Suche und kopierbaren Pfaden."
summary: "Der JSON Viewer zeigt ein Dokument als Baumansicht mit verzögertem Aufklappen, Suche und kopierbaren Pfaden."
steps:
  - "Füge JSON ein oder ziehe eine Datei hinein und klicke auf Baum anzeigen, um JSON online anzeigen zu können. Das Beispiel lädt ein verschachteltes Dokument."
  - "Klappe Zeilen mit den Pfeiltasten oder per Klick auf. Bis Ebene aufklappen öffnet mehrere Ebenen auf einmal; Alle einklappen führt zurück zur Wurzel."
  - "Nutze die Suche, um Schlüssel oder Werte zu finden, und kopiere dann einen JSONPath-Pfad oder den Wert der ausgewählten Zeile."
example:
  caption: "Eine Zeile pro Knoten, mit Typabzeichen, Kinderanzahl und dem JSONPath der Auswahl."
  input: |
    {
      "team": [
        { "name": "Ada", "role": "engineer" },
        { "name": "Grace", "role": "admiral" }
      ]
    }
  output: |
    team                 array (2)
      0                  object (2)
        name             "Ada"
        role             "engineer"
      1                  object (2)
mistakes:
  - "JSON mit einem nachgestellten Komma einzufügen verhindert den Aufbau des Baums; die Fehlermeldung zeigt auf die genaue Zeile."
  - "Zu erwarten, dass jeder Knoten sofort gerendert wird. Große Dokumente klappen verzögert auf, eingeklappte Zweige sind also nicht im DOM."
  - "Einen Wert zu kopieren, der noch eingeklappt ist. Klappe den Knoten zuerst auf oder kopiere den Pfad und prüfe ihn an anderer Stelle."
faq:
  - q: "Kann ich mit dem JSON Viewer eine große JSON-Datei öffnen?"
    a: "Dateien bis 100 MB werden akzeptiert. Der Baum ist virtualisiert und wird in Scheiben aus dem Worker geladen, sodass jederzeit nur die sichtbaren Zeilen in der Seite existieren."
  - q: "Friert der Viewer bei großen Dateien ein?"
    a: "Nein. Parsen und Indexieren laufen in einem Web Worker, und das Ergebnis wird als virtualisierte Liste gerendert, sodass das Scrollen flüssig bleibt, statt den Hauptthread zu blockieren."
  - q: "Welches Format haben kopierte Pfade?"
    a: "Pfade sind JSONPath-Ausdrücke wie $.team[0].name, bereit zum Einfügen in ein Abfragewerkzeug, einen Test oder eine Dokumentation."
  - q: "Kann ich auch Werte durchsuchen, nicht nur Schlüssel?"
    a: "Ja. Die Suche findet Schlüssel und skalare Werte, meldet die Anzahl der Treffer und lässt dich zwischen ihnen springen."
  - q: "Lädt der Viewer mein JSON hoch oder speichert er es?"
    a: "Nein. Das Dokument wird in deinem Browser geparst und beim Schließen des Tabs verworfen. Nichts wird an einen Server gesendet und nichts im Speicher abgelegt."
---

Der JSON Viewer zeigt ein Dokument als Zeilen, die du aufklappen kannst. Diese JSON Baumansicht ist gemacht, um JSON online anzeigen und eine große JSON-Datei öffnen zu können, ohne den ganzen Baum in den DOM zu laden. Jede Zeile nennt Schlüssel, Typ und Wertvorschau; Zweige öffnen sich auf Anforderung.

Der Baum wird in einem Web Worker aufgebaut und der Seite in Scheiben geliefert. Diese Architektur hält den Hauptthread frei: Die Seite enthält nur die gerade sichtbaren Zeilen, nicht das ganze Dokument. Die Suche läuft im selben Worker, findet sowohl Schlüssel als auch skalare Werte und liefert eine Trefferzahl sowie eine Möglichkeit, durch die Ergebnisse zu springen.

Pfade werden als JSONPath angezeigt, zum Beispiel `$.team[0].name`, und lassen sich mit einer Aktion kopieren, ebenso der Wert selbst. Das macht den Viewer nützlich beim Debuggen einer API-Antwort, beim Prüfen, welches Feld sich geändert hat, oder beim Weitergeben eines präzisen Pfads an Kolleginnen und Kollegen. Alles bleibt auf deinem Gerät: kein Upload, kein Konto, kein gespeichertes Dokument.
