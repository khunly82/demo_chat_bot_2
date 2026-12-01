# Instructions pour les agents

## Projet

API backend Node.js qui sert d'intermédiaire entre le frontend React et l'API OpenAI. Les besoins et critères d'acceptation sont dans `PROJECT.md`.

## Avant chaque tâche

1. Lis `docs/STATUS.md` et `docs/HANDOFF.md`.
2. Lis les règles pertinentes dans `docs/rules/` et les décisions dans `docs/decisions/`.
3. Pour une tâche non triviale, annonce brièvement les fichiers concernés, les étapes et la vérification prévue, puis réalise la tâche sans attendre une validation, sauf décision structurante, ambiguïté bloquante ou action explicitement réservée à l'humain.

## Pendant la tâche

- Reste dans le périmètre demandé et conserve les comportements existants.
- N'invente pas de contrat API : aligne routes, schémas et documentation OpenAPI.
- N'expose jamais la clé OpenAI au frontend, aux réponses API ou aux journaux.
- Signale les erreurs explicitement et ne masque pas les échecs par des valeurs de repli.
- Si une décision structurante doit changer, explique l'impact et mets à jour ou crée un ADR.

## Interdit sans accord explicite

- Ajouter, supprimer ou mettre à jour une dépendance.
- Lire, afficher ou modifier `.env` ou tout fichier contenant des secrets.
- Exécuter une commande destructive ou agir hors du projet.
- Faire un commit, pousser une branche ou réécrire l'historique Git.

## Commandes

- Installer : `npm install`
- Développement : `npm run dev`
- Construire : `npm run build`
- Tester : `npm test`
- Lancer en production : `npm start`

## Fin de tâche

1. Lance les vérifications ciblées disponibles et rapporte leurs résultats sans les extrapoler.
2. Mets à jour `docs/STATUS.md`; mets à jour `docs/HANDOFF.md` si la session laisse des étapes utiles à transmettre.
3. Ne fais pas de commit : l'humain relit, puis commite.
