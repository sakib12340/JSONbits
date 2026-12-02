---
locale: de
title: "JSON-FAQ: Häufige Fragen | JSON Bits"
description: "Antworten auf häufige JSON-Fragen: was JSON ist, wie man Dateien erstellt und öffnet, was {} bedeutet und wie JSON Bits deine Daten lokal hält."
faq:
  - q: "Was ist JSON und wofür wird es verwendet?"
    a: "JSON steht für JavaScript Object Notation. Es ist ein kompaktes Textformat für Daten wie Objekte, Arrays, Zeichenketten, Zahlen, Booleans und null. Es wird广泛使用, weil es für Menschen lesbar und für Programme leicht zu erzeugen ist. Deshalb findet man es in APIs, Konfigurationsdateien, Logs und bei Daten, die Dienste austauschen."
  - q: "Wie erstelle ich eine JSON-Datei?"
    a: "Erstelle eine Textdatei und speichere sie mit der Endung .json. Schreibe ein Objekt oder ein Array als obersten Wert, verwende doppelte Anführungszeichen für Namen und Zeichenketten, trenne Elemente mit Kommas und füge weder Kommentare noch abschließende Kommas ein. Danach kannst du den Text im JSON-Validator prüfen."
  - q: "Was ist eine JSON-Datei?"
    a: "Eine JSON-Datei ist eine Textdatei, deren Inhalt der JSON-Syntax folgt. Sie endet meist mit .json und kann ein Objekt, ein Array oder einen einzelnen Wert enthalten. Trotz des Namens ist sie kein ausführbarer Code und nicht auf JavaScript beschränkt; fast jede Programmiersprache kann sie lesen und schreiben."
  - q: "Was ist das JSON-Format?"
    a: "Das JSON-Format wird durch RFC 8259 und ECMA-404 definiert: Daten werden als Objekte, Arrays und Werte geschrieben; Schlüssel und Zeichenketten stehen in doppelten Anführungszeichen; Zahlen, true, false und null stehen ohne Anführungszeichen; Leerzeichen zwischen Tokens sind erlaubt. Ein Dokument, das diese Regeln befolgt, ist gültiges JSON."
  - q: "Wie sieht die Syntax von JSON aus?"
    a: "JSON verwendet geschweifte Klammern für Objekte, eckige Klammern für Arrays, einen Doppelpunkt zwischen Schlüssel und Wert und Kommas zwischen Elementen. Schlüssel und Zeichenketten müssen in doppelten Anführungszeichen stehen. JSON kennt keine Kommentare, keine abschließenden Kommas, keine einfachen Anführungszeichen und keine Schlüssel ohne Anführungszeichen."
  - q: "Was bedeutet {} in JSON?"
    a: "Ein leeres Paar geschweifter Klammern bedeutet ein leeres Objekt: ein Objekt ohne Schlüssel-Wert-Paare. Klammern mit Inhalt wie {\"name\": \"Ada\"} beschreiben ein Objekt. Eckige Klammern beschreiben ein Array, also [] ein leeres Array."
  - q: "Wie öffne ich eine JSON-Datei?"
    a: "Öffne die .json-Datei in einem beliebigen Texteditor, Code-Editor oder im JSON-Viewer von JSON Bits. Um die Struktur statt reiner Textzeilen zu erkunden, füge die Datei ein oder ziehe sie in den Viewer und klappe den Baum auf. Um die Gültigkeit zu prüfen, nutze zuerst den JSON-Validator."
  - q: "Wozu dient ein JSON-Viewer?"
    a: "Ein JSON-Viewer macht aus rohem Text einen aufklappbaren Baum, mit dem du verschachtelte Objekte und Arrays erkunden, Typen und Kinderzahlen sehen, Schlüssel suchen, Pfade kopieren und große Dokumente lesen kannst, ohne Tausende Zeilen zu durchsuchen."
  - q: "Lädt JSON Bits mein JSON hoch?"
    a: "Nein. Alle Tools laufen im Browser-Tab. Dateien werden lokal über die File API gelesen, in einem Web Worker verarbeitet und nie an einen Server gesendet. Die Website hat keinen Upload-Endpunkt, keine Analyse, keine Werbung und eine Sicherheitsrichtlinie, die ausgehende Verbindungen verbietet."
  - q: "Was speichert JSON Bits auf meinem Gerät?"
    a: "Nur zwei Einstellungen: das gewählte Design und die zuletzt verwendete Einrückung. Die Schaltfläche Senden an legt das Dokument kurz in den sessionStorage, damit das nächste Tool es einmal liest und sofort löscht. Der Inhalt wird nie in localStorage, IndexedDB oder Cookies geschrieben."
  - q: "Welche Dateigröße kann ich verarbeiten?"
    a: "Eingaben unter 1 MB werden während der Eingabe verarbeitet. Größere Dateien nutzen einen Button mit Fortschritt, und Dateien über 4 MB zeigen ein Panel für große Dateien. Ab 50 MB erscheint eine Warnung, und bei 100 MB stoppt der Vorgang, damit der Tab flüssig bleibt."
  - q: "Verändert das Formatieren große Zahlen?"
    a: "Nein. Der Formatierer und der Minifizierer arbeiten mit Tokens und bewahren den ursprünglichen Zahlentext. Eine 64-Bit-Zahl wie 9007199254740993 und eine hochpräzise Dezimalzahl wie 4.999999999999999 werden nicht gerundet."
  - q: "Prüft der JWT-Decoder die Signatur?"
    a: "Nein. Er dekodiert nur Header und Nutzlast aus Base64url, damit du Claims und Ablaufzeit lesen kannst. Er warnt vor alg none, fehlender Signatur und abgelaufenen Tokens, aber das Dekodieren beweist nicht, dass ein Token echt ist."
  - q: "Gibt es Werbung oder Tracker auf JSON Bits?"
    a: "Nein. Die Website enthält keine Werbung, keine Analyse, keine Tracker, keine Skripte von Dritten, keine externen Schriften und keine Tracking-Pixel. Alle Ressourcen kommen von derselben Quelle, und die Datenschutzseite erklärt, was lokal passiert und welche Anfragedaten der Host protokollieren kann."
---

JSON ist das Textformat hinter fast allen modernen API-Antworten. Wenn du schon einmal eine Antwort aus dem Browser kopiert, eine Konfigurationsdatei bearbeitet oder einen Baum in einem Entwicklertool aufgeklappt hast, bist du ihm schon begegnet. Diese Seite beantwortet die häufigsten Fragen und erklärt, wie sie auf JSON Bits zutreffen.

## Ein schnelles Bild

Ein JSON-Dokument besteht aus Werten. Ein Wert kann ein Objekt, ein Array, eine Zeichenkette, eine Zahl, `true`, `false` oder `null` sein. Ein Objekt ist eine Menge benannter Werte in geschweiften Klammern. Ein Array ist eine geordnete Liste in eckigen Klammern. Alles andere ist ein einzelner Wert. Mit diesen drei Formen wird der Großteil von JSON leicht lesbar.

Leerzeichen sind nicht Teil der Bedeutung. Zeilenumbrüche und Einrückung helfen Menschen, aber ein Minifizierer kann sie entfernen, ohne die Daten zu ändern. Deshalb sind ein formatiertes Dokument und seine kompakte Version gleichwertig. JSON kennt keine Kommentare: Wenn du ein Feld erklären willst, tue das außerhalb der Datei oder in einem anderen Dokument.

## Wo JSON vorkommt

APIs nutzen JSON, weil es zu den Datenstrukturen passt, die die meisten Sprachen bereits haben. Konfigurationsdateien nutzen es, weil es ohne speziellen Parser lesbar ist. Logs und Streaming-Pipelines nutzen oft JSON Lines, wobei jede Zeile ein unabhängiger JSON-Wert ist. JSON Bits hat eigene Tools für JSON Lines und Konverter für CSV, YAML und XML.

## Wie das zu JSON Bits passt

Jede Tool-Seite hat ihre eigenen häufigen Fragen für genau dieses Werkzeug. Diese Seite ist der Einstieg für allgemeine Fragen zu JSON und zum Datenschutz der Website. Wenn du einen konkreten Fehler beheben willst, decken die Anleitungen unter Lernen typische Probleme ab wie ein unerwartetes Token, Zahlenpräzision und die Umwandlung von JSON in CSV.

## Ein Hinweis zur Genauigkeit

Gültiges JSON ist streng: ein falsch gesetztes Komma oder ein zusätzlicher Kommentar macht das ganze Dokument ungültig. JSON Bits nennt Zeile, Spalte und einen klaren Hinweis statt einer generischen Fehlermeldung, und das Reparatur-Tool kann typische Fehler beheben wie abschließende Kommas, einfache Anführungszeichen, typografische Anführungszeichen, Schlüssel ohne Anführungszeichen, Kommentare und Python-Literale. Prüfe die Änderung, bevor du sie übernimmst: Eine Korrektur kann technisch richtig sein und trotzdem nicht sagen, was du meintest.

Wait I accidentally included Chinese characters "广泛使用" and "文本" in German. Need fix! Must not. Replace:
- "Es wird广泛使用, weil" → "Es wird häufig verwendet, weil"
- "den ursprünglichen Zahlen文本" → "den ursprünglichen Zahnentext"? Actually "Zahlen" + "text" → "Zahlentext". Need fix.

Also "eine falsch gesetzte Komme" typo → "Komma". Need fix. Let's correct via<tool_call:6124c78e>edit<arg_key:6124c78e>path</arg_key:6124c78e><arg_value:6124c78e>C:\Users\Sakib\Documents\JSONbits-main\src\content\faq\de\faq.md