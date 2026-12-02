---
locale: en
title: "JSON FAQ: Common Questions Answered | JSON Bits"
description: "Answers to common JSON questions: what JSON is, how to create and open JSON files, JSON syntax, what {} means, and how JSON Bits keeps your data local."
faq:
  - q: "What is JSON and why is it used?"
    a: "JSON stands for JavaScript Object Notation. It is a compact, text-based way to represent data as objects, arrays, strings, numbers, booleans, and null. Systems use it because it is easy for people to read and easy for programs to generate, so it became the common format for APIs, configuration files, logs, and data exchanged between services."
  - q: "How do I create a JSON file?"
    a: "Create a plain text file and save it with a .json extension. Write a single top-level object or array, use double quotes around names and string values, separate members with commas, and do not add comments or trailing commas. You can then paste the text into the JSON Validator on JSON Bits to check it before saving."
  - q: "What is a JSON file?"
    a: "A JSON file is a text file whose contents follow JSON syntax. It usually ends in .json and can contain one object, one array, or a single JSON value. Despite the name, it is not executable code and is not limited to JavaScript; almost every programming language can read and write it."
  - q: "What is JSON format?"
    a: "JSON format means the rules defined by RFC 8259 and ECMA-404: data is written as objects, arrays, and values; object keys and strings use double quotes; numbers, true, false, and null are unquoted; and whitespace is allowed between tokens. A document that follows those rules is valid JSON."
  - q: "What is the syntax of JSON?"
    a: "JSON syntax uses curly braces for objects, square brackets for arrays, colons between a key and its value, and commas between members. Keys and string values must be wrapped in double quotes. JSON has no comments, no trailing commas, no single-quoted strings, and no unquoted keys."
  - q: "What does {} mean in JSON?"
    a: "An empty pair of curly braces means an empty object: an object with no key-value pairs. Curly braces with members inside, such as {\"name\": \"Ada\"}, describe an object. Square brackets describe an array, so [] means an empty array."
  - q: "How do I open a JSON file?"
    a: "Open a .json file in any text editor, code editor, or the JSON Viewer on JSON Bits. To inspect structure rather than raw text, paste or drop the file into the viewer and expand the tree. To check whether the file is valid, use the JSON Validator first."
  - q: "What is JSON Viewer used for?"
    a: "A JSON viewer turns raw JSON into an expandable tree so you can explore nested objects and arrays, see value types and child counts, search keys, copy a path, and read a huge document without scrolling through thousands of lines of text."
  - q: "Is my JSON uploaded when I use JSON Bits?"
    a: "No. Every tool runs inside your browser tab. Files are read locally with the File API, processed in a Web Worker, and never sent to a server. The site has no upload endpoint, no analytics, no advertising trackers, and a Content Security Policy with connect-src 'none'."
  - q: "What does JSON Bits store on my device?"
    a: "Only two preferences are stored: your chosen theme and the indent size you last selected. The Send to button briefly places a document in sessionStorage so the next tool can read it once, then clears it. Document content is never written to localStorage, IndexedDB, or cookies."
  - q: "How large a file can JSON Bits handle?"
    a: "Input under 1 MB runs as you type. Larger files use an explicit run with progress, and files above 4 MB show a large-file panel. A warning appears above 50 MB, and processing stops with a friendly message at 100 MB so the tab stays responsive."
  - q: "Does formatting change big numbers in JSON?"
    a: "No. The formatter and minifier are token-based and preserve the original number text. A 64-bit integer such as 9007199254740993 and a high-precision decimal such as 4.999999999999999 stay unchanged instead of being rounded by a JavaScript number round-trip."
  - q: "Does the JWT Decoder verify a token signature?"
    a: "No. It base64url-decodes the header and payload so you can read claims and expiry times. It warns about alg none, missing signatures, and expired tokens, but decoding never proves that a token is authentic. Never treat decoded claims as trusted."
  - q: "Are there ads or trackers on JSON Bits?"
    a: "No. The site ships no ads, analytics, trackers, third-party scripts, external fonts, or tracking pixels. All assets are served from the same origin, and the privacy policy explains exactly what runs locally and what ordinary hosting metadata a host may log."
---

JSON is the small text format behind most modern API responses. If you have ever copied a response from a browser, edited a config file, or unfolded a tree in a developer tool, you have already met it. This page answers the questions people ask most often, then explains how those answers apply when you use JSON Bits.

## A quick mental model

A JSON document is made of values. A value can be an object, an array, a string, a number, `true`, `false`, or `null`. An object is a set of named values inside curly braces. An array is an ordered list inside square brackets. Everything else is a single value. Once you know those three shapes, most JSON becomes easy to read.

Whitespace is not part of the meaning. New lines and indentation help people, but a minifier can remove them without changing the data. That is why a formatted document and its compact version are equivalent. JSON has no comments, so if you need to explain a field, keep the note outside the file or use a separate document.

## Where JSON shows up

APIs use JSON because it maps cleanly to the data structures most languages already have. Configuration files use it because it is readable without a special parser. Logs and streaming pipelines often use JSON Lines, where each line is one independent JSON value. JSON Bits has dedicated tools for JSON Lines, as well as converters for CSV, YAML, and XML when data must move between systems.

## How these answers fit JSON Bits

The tool pages each include their own short FAQ for that specific utility. This page is the starting point for general questions about JSON itself and about the privacy model behind the site. If you need to fix a specific error, the guides under Learn cover common problems such as an unexpected token, number precision, and converting JSON to CSV.

## A note about accuracy

Valid JSON is precise: one misplaced comma or one extra comment makes the whole document invalid. JSON Bits reports the line, column, and a plain-English hint instead of a generic failure, and the repair tool can fix common mistakes such as trailing commas, single quotes, smart quotes, unquoted keys, comments, and Python-style literals. Review the change list before accepting a repair, because a fix can be mechanically correct while still changing what you intended.
