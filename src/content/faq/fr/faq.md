---
locale: fr
title: "FAQ JSON : questions courantes | JSON Bits"
description: "Réponses aux questions courantes sur JSON : sa définition, créer et ouvrir un fichier, le sens de {} et la confidentialité avec JSON Bits, sans détour."
faq:
  - q: "Qu’est-ce que JSON et à quoi sert-il ?"
    a: "JSON signifie JavaScript Object Notation. C’est un format de texte compact pour représenter des données : objets, tableaux, chaînes, nombres, booléens et null. Il est utilisé parce qu’il est lisible par les humains et facile à produire pour les programmes, ce qui en fait un format courant pour les API, les fichiers de configuration, les journaux et les échanges entre services."
  - q: "Comment créer un fichier JSON ?"
    a: "Créez un fichier texte et enregistrez-le avec l’extension .json. Écrivez un objet ou un tableau comme valeur principale, mettez les noms et les chaînes entre guillemets doubles, séparez les membres par des virgules et n’ajoutez ni commentaire ni virgule finale. Vous pouvez ensuite le coller dans le validateur JSON pour le vérifier."
  - q: "Qu’est-ce qu’un fichier JSON ?"
    a: "Un fichier JSON est un fichier texte dont le contenu suit la syntaxe JSON. Il se termine généralement par .json et peut contenir un objet, un tableau ou une seule valeur. Malgré son nom, ce n’est pas du code exécutable et il n’est pas limité à JavaScript : presque tous les langages savent le lire et l’écrire."
  - q: "Qu’est-ce que le format JSON ?"
    a: "Le format JSON correspond aux règles RFC 8259 et ECMA-404 : les données s’écrivent comme objets, tableaux et valeurs ; les clés et les chaînes utilisent des guillemets doubles ; les nombres, true, false et null ne sont pas entre guillemets ; et les espaces entre les jetons sont autorisés. Un document qui suit ces règles est un JSON valide."
  - q: "Quelle est la syntaxe de JSON ?"
    a: "La syntaxe JSON utilise des accolades pour les objets, des crochets pour les tableaux, deux points entre une clé et sa valeur, et des virgules entre les membres. Les clés et les chaînes doivent être entourées de guillemets doubles. JSON n’accepte ni commentaires, ni virgules finales, ni chaînes entre guillemets simples, ni clés sans guillemets."
  - q: "Que signifie {} en JSON ?"
    a: "Deux accolades vides signifient un objet vide : un objet sans paire clé-valeur. Des accolades avec du contenu, comme {\"name\": \"Ada\"}, décrivent un objet. Les crochets décrivent un tableau, donc [] est un tableau vide."
  - q: "Comment ouvrir un fichier JSON ?"
    a: "Ouvrez le fichier .json avec n’importe quel éditeur de texte, éditeur de code ou avec le visualiseur JSON de JSON Bits. Pour explorer la structure plutôt que de lire des lignes de texte, collez ou déposez le fichier dans le visualiseur et dépliez l’arbre. Pour vérifier sa validité, utilisez d’abord le validateur JSON."
  - q: "À quoi sert un visualiseur JSON ?"
    a: "Un visualiseur JSON transforme le texte en arbre dépliable pour explorer les objets et tableaux imbriqués, voir les types et les nombres d’enfants, rechercher des clés, copier un chemin et lire un grand document sans parcourir des milliers de lignes."
  - q: "JSON Bits envoie-t-il mon JSON quelque part ?"
    a: "Non. Tous les outils fonctionnent dans l’onglet du navigateur. Les fichiers sont lus localement avec l’API Fichiers, traités dans un Web Worker et jamais envoyés à un serveur. Le site n’a pas de point d’envoi, ni d’analyse, ni de publicité, et sa politique de sécurité interdit les connexions sortantes."
  - q: "Que stocke JSON Bits sur mon appareil ?"
    a: "Seules deux préférences : le thème choisi et la dernière taille d’indentation. Le bouton Envoyer vers place brièvement le document dans sessionStorage pour que l’outil suivant le lise une fois, puis le supprime. Le contenu n’est jamais écrit dans localStorage, IndexedDB ni les cookies."
  - q: "Quelle taille de fichier puis-je traiter ?"
    a: "Une entrée de moins de 1 Mo est traitée pendant la saisie. Les fichiers plus grands utilisent un bouton avec progression, et ceux qui dépassent 4 Mo affichent un panneau pour les grands fichiers. Un avertissement apparaît au-delà de 50 Mo et le traitement s’arrête à 100 Mo pour garder l’onglet réactif."
  - q: "Le formatage change-t-il les grands nombres ?"
    a: "Non. Le formateur et le minifieur travaillent avec des jetons et conservent le texte d’origine du nombre. Un entier 64 bits comme 9007199254740993 et un décimal de haute précision comme 4.999999999999999 ne sont pas arrondis."
  - q: "Le décodeur JWT vérifie-t-il la signature ?"
    a: "Non. Il décode seulement l’en-tête et la charge en base64url pour vous laisser lire les claims et l’expiration. Il signale un algorithme none, une signature absente ou un token expiré, mais décoder ne prouve pas que le token est authentique."
  - q: "Y a-t-il des publicités ou des traceurs sur JSON Bits ?"
    a: "Non. Le site ne contient ni publicité, ni analyse, ni traceur, ni script tiers, ni police externe, ni pixel de suivi. Toutes les ressources viennent de la même origine et la politique de confidentialité explique ce qui se passe localement et quelles métadonnées de requête l’hébergement peut enregistrer."
---

JSON est le format de texte derrière presque toutes les réponses des API modernes. Si vous avez déjà copié une réponse depuis le navigateur, modifié un fichier de configuration ou déplié un arbre dans un outil de développement, vous avez déjà rencontré JSON. Cette page répond aux questions les plus fréquentes et explique comment elles s’appliquent à JSON Bits.

## Une idée simple

Un document JSON est composé de valeurs. Une valeur peut être un objet, un tableau, une chaîne, un nombre, `true`, `false` ou `null`. Un objet est un ensemble de valeurs nommées entre accolades. Un tableau est une liste ordonnée entre crochets. Tout le reste est une valeur unique. Avec ces trois formes, la plupart des JSON deviennent faciles à lire.

Les espaces ne font pas partie du sens. Les nouvelles lignes et l’indentation aident les humains, mais un minifieur peut les retirer sans changer les données. C’est pourquoi un document formaté et sa version compacte sont équivalents. JSON n’accepte pas de commentaires : si vous devez expliquer un champ, faites-le hors du fichier ou dans un autre document.

## Où JSON apparaît

Les API utilisent JSON parce qu’il correspond aux structures de données que la plupart des langages ont déjà. Les fichiers de configuration l’utilisent parce qu’il se lit sans analyseur spécial. Les journaux et les flux de streaming utilisent souvent JSON Lines, où chaque ligne est une valeur JSON indépendante. JSON Bits propose des outils dédiés à JSON Lines et des convertisseurs vers CSV, YAML et XML.

## Comment cela s’applique à JSON Bits

Chaque page d’outil contient ses propres questions fréquentes pour cet usage précis. Cette page est le point de départ pour les questions générales sur JSON et sur la confidentialité du site. Si vous devez corriger une erreur précise, les guides de la section Apprendre couvrent les problèmes courants comme un jeton inattendu, la précision des nombres et la conversion de JSON en CSV.

## Une note sur la précision

Un JSON valide est strict : une virgule mal placée ou un commentaire de trop rend tout le document invalide. JSON Bits indique la ligne, la colonne et une explication claire au lieu d’une erreur générique, et l’outil de réparation peut corriger les erreurs courantes comme les virgules finales, les guillemets simples, les guillemets typographiques, les clés sans guillemets, les commentaires et les littéraux Python. Vérifiez la modification avant de l’accepter : une correction peut être techniquement juste mais ne pas dire ce que vous vouliez.
