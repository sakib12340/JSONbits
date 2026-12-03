---
locale: fr
toolId: json-validator
title: "Validateur JSON en ligne : gratuit et privé | JSON Bits"
description: "Utilisez notre validateur JSON pour valider JSON en ligne et vérifier la syntaxe JSON avec ligne et colonne exactes. Rien n’est envoyé ni stocké."
summary: "Le validateur JSON vérifie si un document respecte la grammaire et indique où et pourquoi il échoue."
steps:
  - "Collez du JSON dans le volet d’entrée ou déposez un fichier .json sur la page. Le bouton Exemple charge un document court que vous pouvez casser volontairement."
  - "Cliquez sur Valider ou appuyez sur Ctrl/Cmd+Entrée. Le contrôle sert à vérifier la syntaxe JSON et se termine en quelques millisecondes, même sur un gros document."
  - "Lisez le résultat. Un JSON valide affiche le nombre d’objets, de tableaux, de clés et de valeurs ; un JSON invalide indique la ligne, la colonne et une correction suggérée."
example:
  caption: "Une virgule finale est signalée à la ligne et à la colonne où l’analyseur s’est arrêté."
  input: |
    {
      "name": "JSON Bits",
      "private": true,
    }
  output: |
    JSON invalide
    Ligne 4, colonne 1
    Piste : supprimez la virgule finale avant l’accolade fermante.
mistakes:
  - "Une virgule finale après la dernière propriété est l’échec le plus courant. JSON autorise une virgule seulement entre les membres, jamais après le dernier."
  - "Les commentaires, les clés sans guillemets et les chaînes entre apostrophes viennent des habitudes JavaScript et sont rejetés par la grammaire JSON."
  - "Les retours à la ligne ou tabulations littéraux dans une chaîne sont invalides ; utilisez les formes échappées \\n et \\t."
  - "Deux valeurs côte à côte, ou une virgule manquante entre deux propriétés, produisent une erreur qui pointe vers la seconde valeur plutôt que vers la virgule absente."
faq:
  - q: "Puis-je vérifier la syntaxe JSON sans envoyer mes données ?"
    a: "Pas encore. Cette page vérifie uniquement la syntaxe JSON, ce qui fait échouer la plupart des documents cassés. Un validateur de schéma JSON séparé est prévu comme outil ultérieur."
  - q: "La validation envoie-t-elle mes données quelque part ?"
    a: "Non. Le contrôle s’exécute dans un Web Worker de cet onglet, et la page est conçue pour ne pas pouvoir effectuer de requête réseau pendant qu’un outil est ouvert."
  - q: "Quelle est la précision de l’emplacement de l’erreur ?"
    a: "Le validateur indique la ligne et la colonne où l’analyse s’est arrêtée, montre un extrait avec le caractère fautif et ajoute une piste nommant la cause probable."
  - q: "Puis-je valider un gros fichier ?"
    a: "Oui. Les fichiers jusqu’à 100 Mo sont acceptés. Les documents volumineux s’exécutent à la demande avec un état de progression, et le résultat reste un résumé au lieu d’afficher le fichier en texte."
  - q: "Un JSON valide signifie-t-il que les données sont correctes ?"
    a: "Non. La validité syntaxique signifie seulement que le document suit la grammaire JSON. Les champs obligatoires, les types et les règles métier demandent un schéma ou vos propres contrôles."
---

Le validateur JSON répond à une question précise : ce document suit-il la grammaire JSON ? Vous pouvez valider JSON en ligne en collant un texte ou en déposant un fichier, et vérifier la syntaxe JSON d’un clic. Le contrôle se fait dans un Web Worker, donc un gros fichier ne bloque pas la page.

Pour une entrée valide, le résultat résume le document : combien d’objets et de tableaux il contient, combien de valeurs et de clés ont été comptées et combien de temps le contrôle a pris. Pour une entrée invalide, le panneau indique la ligne et la colonne où l’analyse s’est arrêtée, montre les caractères environnants et explique la cause probable en termes clairs, par exemple qu’une virgule avant une accolade fermante n’est pas autorisée.

La validation ne modifie pas vos données et ne les stocke pas. Rien n’est envoyé, et le document disparaît à la fermeture de l’onglet. Utilisez le formateur lorsque vous voulez le même contrôle plus une sortie indentée, ou JSON Repair lorsque les erreurs sont mécaniques et que vous préférez les corriger automatiquement.
