# Règles de développement

## Lisibilité

- Des noms explicites pour les variables, fonctions et fichiers.
- Une fonction fait une seule chose. Au-delà d'une trentaine de lignes, envisager de la découper.
- Pas de code mort ni de code commenté conservé « pour plus tard ».
- Les commentaires expliquent pourquoi, pas comment.

## Langue

- Code (variables, fonctions, fichiers) : [anglais / français]
- Commentaires, textes affichés et documentation : français

## Modifications

- Les modifications se limitent à la tâche en cours. Pas de refactorisation non demandée.
- Réutiliser une fonction existante plutôt que la recopier.
- Les erreurs prévisibles (champ vide, donnée absente) produisent un message compréhensible pour l'utilisateur.

## Vérification

- Une tâche est terminée quand ses critères d'acceptation (`PROJECT.md`) sont vérifiés.
- La console du navigateur et le terminal n'affichent aucune erreur.
