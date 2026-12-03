---
locale: fr
toolId: json-viewer
title: "Visionneuse JSON en ligne : gratuite et privée | JSON Bits"
description: "Utilisez notre visionneuse JSON pour afficher JSON en arbre et ouvrir un gros fichier JSON sans figer la page. Recherchez des clés et copiez des chemins."
summary: "La visionneuse JSON présente un document sous forme d’arbre virtualisé avec recherche et chemins copiables."
steps:
  - "Collez du JSON ou déposez un fichier, puis cliquez sur Voir l’arbre pour afficher JSON en arbre. L’exemple charge un document imbriqué avec des tableaux et des objets."
  - "Ouvrez les lignes avec les flèches ou un clic. Développer jusqu’au niveau ouvre plusieurs niveaux d’un coup ; Tout replier revient à la racine."
  - "Utilisez Rechercher pour trouver des clés ou des valeurs, puis copiez un chemin JSONPath ou la valeur de la ligne sélectionnée."
example:
  caption: "Une ligne par nœud, avec des badges de type, le nombre d’enfants et le chemin JSONPath de la sélection."
  input: |
    {
      "team": [
        { "name": "Ada", "role": "engineer" },
        { "name": "Grace", "role": "admiral" }
      ]
    }
  output: |
    team                 array (2)
      0                  objet (2)
        name             "Ada"
        role             "engineer"
      1                  objet (2)
mistakes:
  - "Coller du JSON avec une virgule finale empêche la construction de l’arbre ; l’erreur indique la ligne exacte."
  - "Attendre que tous les nœuds soient rendus d’un coup. Les grands documents s’ouvrent à la demande, donc les branches repliées ne sont pas dans le DOM."
  - "Copier une valeur encore repliée. Ouvrez d’abord le nœud, ou copiez le chemin et inspectez-le ailleurs."
faq:
  - q: "Puis-je ouvrir un gros fichier JSON dans la visionneuse ?"
    a: "Les fichiers jusqu’à 100 Mo sont acceptés. L’arbre est virtualisé et récupéré par tranches depuis le worker, donc seules les lignes visibles existent dans la page à un instant donné."
  - q: "Le visualiseur se fige-t-il sur les gros fichiers ?"
    a: "Non. L’analyse et l’indexation se font dans un Web Worker, et le résultat est rendu sous forme de liste virtualisée, donc le défilement reste fluide au lieu de bloquer le fil principal."
  - q: "Quel format utilisent les chemins copiés ?"
    a: "Les chemins sont des expressions JSONPath comme $.team[0].name, prêtes à être collées dans un outil de requête, un test ou une documentation."
  - q: "Puis-je rechercher des valeurs en plus des clés ?"
    a: "Oui. La recherche correspond aux clés et aux valeurs scalaires, indique combien de résultats ont été trouvés et permet de passer de l’un à l’autre."
  - q: "Le visualiseur envoie-t-il ou stocke-t-il mon JSON ?"
    a: "Non. Le document est analysé dans votre navigateur et abandonné à la fermeture de l’onglet. Rien n’est envoyé à un serveur et rien n’est écrit dans le stockage."
---

La visionneuse JSON présente un document en lignes que vous pouvez déplier. C’est un visualiseur JSON pensé pour afficher JSON en arbre et ouvrir un gros fichier JSON sans charger tout le DOM : chaque ligne montre une clé, un type et un aperçu, et les branches s’ouvrent à la demande.

L’arbre est construit dans un Web Worker et servi à la page par tranches. Cette architecture libère le fil principal : la page ne contient que les lignes actuellement visibles, pas le document entier. La recherche s’exécute dans le même worker et correspond aux clés comme aux valeurs scalaires, en renvoyant un nombre de résultats et un moyen de les parcourir.

Les chemins sont affichés en JSONPath, par exemple `$.team[0].name`, et peuvent être copiés en une action, avec la valeur elle-même. Le visualiseur est donc utile pour déboguer une réponse d’API, vérifier quel champ a changé ou transmettre un chemin précis à un collègue. Tout reste sur votre appareil : aucun envoi, aucun compte et aucun document stocké.
