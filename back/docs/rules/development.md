# Règles de développement

## Langues et types

- Code, noms de variables, fonctions et fichiers : anglais.
- Commentaires, messages destinés aux utilisateurs et documentation : français, sauf termes d'API standard.
- TypeScript en mode strict; préférer des types explicites aux conversions de type non justifiées.

## Lisibilité

- Des noms explicites pour les variables, fonctions et fichiers.
- Une fonction fait une seule chose. Au-delà d'une trentaine de lignes, envisager de la découper.
- Pas de code mort ni de code commenté conservé « pour plus tard ».
- Les commentaires expliquent pourquoi, pas comment.

## Modifications

- Les modifications se limitent à la tâche en cours. Pas de refactorisation non demandée.
- Réutiliser une fonction existante plutôt que la recopier.
- Valider les entrées à la frontière HTTP et renvoyer des erreurs stables et documentées.
- Ne pas ajouter ou mettre à jour de dépendance sans accord explicite; vérifier son nom, sa maintenance et sa nécessité avant de la proposer.
- Garder cohérents les schémas Fastify, le contrat OpenAPI et les tests.

## Vérification

- Une tâche est terminée quand les critères d'acceptation concernés dans `PROJECT.md` sont vérifiés.
- Utiliser les tests ciblés et scripts disponibles; ne pas prétendre avoir exécuté des vérifications qui ne sont pas configurées.
- Mettre à jour `docs/STATUS.md` après chaque tâche terminée.
