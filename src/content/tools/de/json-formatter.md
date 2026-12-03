---
locale: de
toolId: json-formatter
title: "JSON formatieren online: kostenlos & privat | JSON Bits"
description: "Mit unserem JSON Formatter online JSON formatieren – 2 oder 4 Leerzeichen, Tabs, präzise Fehler und große Zahlen bleiben erhalten. Kein Upload."
summary: "Der JSON Formatter verwandelt kompaktes JSON in ein gleichmäßig eingerücktes Dokument, ohne Werte zu verändern."
steps:
  - "Füge JSON in den Eingabebereich ein, ziehe eine .json-Datei an eine beliebige Stelle der Seite oder klicke auf Datei öffnen. Beispiel lädt ein Dokument mit verschachtelten Objekten, Arrays und einer 64-Bit-Ganzzahl."
  - "Wähle die Einrückung in der Werkzeugleiste, um JSON zu verschönern. Zwei Leerzeichen sind voreingestellt; vier Leerzeichen oder Tabs passen zu den meisten Editoren."
  - "Klicke auf Formatieren oder drücke Ctrl/Cmd+Enter und kopiere dann das Ergebnis oder lade es als formatted.json herunter."
example:
  caption: "Kompakte Eingabe links und formatierte Ausgabe des JSON Formatter rechts."
  input: '{"project":"JSON Bits","private":true,"downloads":9007199254740993,"tags":["json","formatter"]}'
  output: |
    {
      "project": "JSON Bits",
      "private": true,
      "downloads": 9007199254740993,
      "tags": ["json", "formatter"]
    }
mistakes:
  - "Ein nachgestelltes Komma nach der letzten Eigenschaft oder dem letzten Array-Element ist in JSON ungültig. Entferne das Komma oder lasse das Dokument von JSON Repair reparieren."
  - "Aus JavaScript kopierte Kommentare (// oder /* */) gehören nicht zur JSON-Grammatik und müssen entfernt werden."
  - "Schlüssel ohne Anführungszeichen und einfache Anführungszeichen sind gültiges JavaScript, aber kein gültiges JSON. Setze Schlüssel und Zeichenketten in doppelte Anführungszeichen."
  - "Typografische Anführungszeichen aus einem Textverarbeitungsprogramm sehen wie doppelte Anführungszeichen aus, sind aber andere Zeichen. Ersetze sie durch gerade Anführungszeichen."
faq:
  - q: "Kann ich online JSON formatieren, ohne die Datei hochzuladen?"
    a: "Nein. Die Formatierung läuft in einem Web Worker in diesem Browser-Tab. Die Seite stellt während der Arbeit keine Netzwerkanfrage, und es gibt keinen Server, der das Dokument empfangen könnte."
  - q: "Verändert die Formatierung große Zahlen?"
    a: "Nein. Der Formatierer kopiert Zahlentoken exakt, statt sie zu parsen und neu zu serialisieren. 9007199254740993 behält alle sechzehn Ziffern, und lange Dezimalzahlen behalten jede Nachkommastelle."
  - q: "Wie große Dateien kann ich formatieren?"
    a: "Dateien bis 100 MB werden akzeptiert. Eingaben unter 1 MB aktualisieren sich beim Tippen; größere Dokumente laufen auf Anforderung mit Fortschrittsanzeige, damit die Seite nie einfriert."
  - q: "Warum meldet scheinbar gültiges JSON einen Fehler?"
    a: "Meist sind ein nachgestelltes Komma, ein Kommentar oder einfache Anführungszeichen die Ursache. Die Fehleranzeige nennt Zeile und Spalte, zeigt einen Ausschnitt und schlägt die Korrektur in verständlichen Worten vor."
  - q: "Kann ich eine JSON-Datei formatieren, ohne sie in einem Texteditor zu öffnen?"
    a: "Ja. Ziehe die Datei auf die Seite oder klicke auf Datei öffnen. Der Formatierer liest sie lokal, zeigt Dateiname und Größe an und bietet das formatierte Ergebnis zum Download an."
---

JSON formatieren bedeutet, kompaktes oder ungleichmäßig eingerücktes JSON lesbar zu machen. Mit diesem JSON Formatter online kannst du JSON verschönern und zwischen zwei, vier Leerzeichen oder Tabs wählen, ohne einen Wert zu ändern. Eine 64-Bit-Ganzzahl wie 9007199254740993 behält alle Ziffern, weil Zahlentoken als Text kopiert werden.

Alles läuft in einem Web Worker in diesem Browser-Tab. Text, den du einfügst, ablegst oder öffnest, wird nirgendwohin gesendet: Es gibt keinen Upload-Endpunkt, kein Konto und keine Analysen, die den Inhalt lesen. Große Dokumente laufen durch denselben Worker, sodass eine mehrere Megabyte große Datei einen Fortschrittsstatus erzeugt, statt die Seite einzufrieren.

Ist das Dokument ungültig, stoppt der Formatierer beim ersten Problem und meldet Zeile, Spalte, einen kurzen Ausschnitt und einen verständlichen Hinweis. Korrigiere die Eingabe und starte erneut. Die Einrückungseinstellung wird nur in diesem Browser gespeichert; das JSON selbst wird nie persistiert.
