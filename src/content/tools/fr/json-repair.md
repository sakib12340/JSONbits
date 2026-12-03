---
locale: fr
toolId: json-repair
title: "Réparer JSON en ligne : gratuit et privé | JSON Bits"
description: "Réparer JSON dans le navigateur : corriger JSON invalide, une virgule en trop dans JSON, les commentaires et les guillemets. Chaque changement est listé."
summary: "Réparer JSON corrige les erreurs mécaniques et affiche la liste des corrections avant d’utiliser le résultat."
steps:
  - "Collez le document cassé ou déposez un fichier pour réparer JSON. Appuyez sur Réparer ou sur Ctrl/Cmd+Entrée ; l’exemple réunit plusieurs erreurs courantes."
  - "Parcourez la liste des corrections appliquées, comme les virgules finales supprimées ou les guillemets typographiques remplacés, à côté de la sortie réparée."
  - "Copiez ou téléchargez le JSON propre, puis passez-le dans le validateur pour confirmer le résultat avant de le publier."
example:
  caption: "Le rapport de réparation nomme chaque changement pour que rien ne soit corrigé en silence."
  input: |
    {
      name: 'JSON Bits',   // product name
      "private": True,
    }
  output: |
    {
      "name": "JSON Bits",
      "private": true
    }
mistakes:
  - "Réparer un document auquel il manque une valeur ou un crochet. Les corrections mécaniques ne peuvent pas inventer de données, le résultat échoue donc encore à la validation."
  - "Supposer que la sortie réparée est sémantiquement correcte. Parcourez la liste des corrections ; un commentaire supprimé pouvait porter une information."
  - "Utiliser la réparation sur un document qui n’est pas du JSON, comme un module JavaScript avec des imports et des expressions."
faq:
  - q: "Peut-il corriger une virgule en trop dans JSON ?"
    a: "Les commentaires, les virgules finales, les chaînes entre guillemets simples, les guillemets typographiques, les clés sans guillemets et les littéraux Python comme None, True et False. Chaque réparation est listée pour que vous puissiez la vérifier."
  - q: "La réparation modifie-t-elle mes données ?"
    a: "Elle ne réécrit que la syntaxe. Les clés, les valeurs et leur ordre restent identiques, et les jetons numériques sont conservés plutôt que recalculés."
  - q: "La réparation peut-elle fermer un crochet manquant ?"
    a: "Pas de manière fiable. L’outil corrige les erreurs courantes de ponctuation et de guillemets ; un document structurellement incomplet demande une correction manuelle, et le validateur indique où il casse."
  - q: "Puis-je faire confiance à la sortie réparée ?"
    a: "Parcourez d’abord la liste des corrections. Les réparations sont déterministes et affichées explicitement, mais supprimer un commentaire ou convertir True en true est une décision que vous devez confirmer."
  - q: "Le JSON cassé est-il envoyé à un serveur ?"
    a: "Non. La réparation s’exécute dans un Web Worker de cet onglet, donc les documents invalides comme les documents valides restent sur votre appareil."
---

Réparer JSON aide quand un document échoue pour des raisons mécaniques : commentaires, guillemets simples, clés sans guillemets ou virgule en trop dans JSON. L’outil peut corriger un JSON invalide dans votre navigateur, mais il liste chaque changement pour que rien ne soit modifié en silence.

La réparation s’exécute dans un Web Worker, la page reste donc réactive même avec une entrée volumineuse. Les jetons numériques sont copiés en texte, ce qui signifie qu’un document réparé conserve intacts ses entiers de 64 bits et ses décimales longues. La sortie peut être copiée ou téléchargée immédiatement.

Réparer est une commodité, pas un remplacement de la relecture. Si un commentaire portait un sens, ou si un littéral Python était volontaire, la liste des corrections indique ce qui a changé pour que vous puissiez décider. Après la réparation, passez le document dans le validateur JSON pour confirmer qu’il est analysé, puis continuez avec le formateur ou la visionneuse. Rien n’est envoyé à aucun moment.
