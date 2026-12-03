---
locale: fr
toolId: json-formatter
title: "Formateur JSON en ligne : gratuit et privé | JSON Bits"
description: "Utilisez notre formateur JSON pour formater JSON en ligne avec 2 ou 4 espaces. Erreurs précises, grands nombres intacts, rien n’est envoyé au serveur."
summary: "Le formateur JSON transforme un document compact en texte indenté sans modifier les valeurs ni les nombres."
steps:
  - "Collez du JSON dans le volet d’entrée, déposez un fichier .json n’importe où sur la page ou cliquez sur Ouvrir un fichier. Exemple charge un document avec des objets imbriqués, des tableaux et un entier 64 bits."
  - "Choisissez la taille d’indentation dans la barre d’outils pour embellir JSON. Deux espaces est la valeur par défaut ; quatre espaces ou des tabulations correspondent à la plupart des éditeurs."
  - "Cliquez sur Formater ou appuyez sur Ctrl/Cmd+Entrée, puis copiez le résultat ou téléchargez-le sous le nom formatted.json."
example:
  caption: "Entrée compacte et sortie du formateur JSON avec indentation régulière."
  input: '{"project":"JSON Bits","private":true,"downloads":9007199254740993,"tags":["json","formatter"]}'
  output: |
    {
      "project": "JSON Bits",
      "private": true,
      "downloads": 9007199254740993,
      "tags": ["json", "formatter"]
    }
mistakes:
  - "Les virgules finales après la dernière propriété ou le dernier élément d’un tableau sont invalides en JSON. Supprimez-la, ou passez le document dans JSON Repair."
  - "Les commentaires copiés depuis JavaScript (// ou /* */) ne font pas partie de la grammaire JSON et doivent être retirés."
  - "Les clés sans guillemets et les chaînes entre apostrophes sont du JavaScript valide, pas du JSON. Entourez clés et chaînes de guillemets doubles."
  - "Les guillemets typographiques collés depuis un traitement de texte ressemblent à des guillemets doubles, mais forment un autre caractère. Remplacez-les par des guillemets droits."
faq:
  - q: "Puis-je formater JSON en ligne sans envoyer le fichier ?"
    a: "Non. Le formatage s’exécute dans un Web Worker à l’intérieur de cet onglet. La page n’effectue aucune requête réseau pendant que vous travaillez, et aucun serveur ne pourrait recevoir le document."
  - q: "Le formatage modifie-t-il les grands nombres ?"
    a: "Non. Le formateur copie les tokens numériques tels quels au lieu de les analyser puis de les sérialiser à nouveau. 9007199254740993 garde ses seize chiffres et les longs décimales conservent chaque position."
  - q: "Quelle taille de fichier puis-je formater ?"
    a: "Les fichiers jusqu’à 100 Mo sont acceptés. Les entrées de moins de 1 Mo se mettent à jour pendant la saisie ; les documents plus grands s’exécutent à la demande avec un état de progression pour que la page ne se fige jamais."
  - q: "Pourquoi un JSON qui semble valide produit-il une erreur ?"
    a: "Les causes habituelles sont une virgule finale, un commentaire ou des apostrophes. Le panneau d’erreur indique la ligne et la colonne, montre un extrait et suggère la correction en termes clairs."
  - q: "Puis-je formater un fichier sans l’ouvrir dans un éditeur de texte ?"
    a: "Oui. Déposez le fichier sur la page ou cliquez sur Ouvrir un fichier. Le formateur le lit en local, affiche son nom et sa taille, et propose le résultat formaté au téléchargement."
---

Le formateur JSON transforme un JSON compact ou mal espacé en un document facile à lire. Vous pouvez formater JSON en ligne avec deux ou quatre espaces, ou embellir JSON sans toucher aux valeurs. Un entier 64 bits comme 9007199254740993 garde ses chiffres car le formateur copie les tokens numériques comme texte.

Tout s’exécute dans un Web Worker à l’intérieur de cet onglet. Le texte que vous collez, déposez ou ouvrez n’est jamais envoyé nulle part : il n’y a ni point de terminaison de téléchargement, ni compte, ni analyse qui lirait le contenu. Les documents volumineux passent par le même worker, donc un fichier de plusieurs mégaoctets affiche un état de progression au lieu de figer la page.

Si le document est invalide, le formateur s’arrête au premier problème et indique la ligne, la colonne, un court extrait et une piste claire. Corrigez l’entrée puis relancez. La préférence d’indentation est stockée uniquement dans ce navigateur ; le JSON lui-même n’est jamais conservé.
