# Règles de sécurité

## Secrets

- Les secrets (clés d'API, mots de passe, jetons) se trouvent uniquement dans `.env`.
- `.env` est listé dans `.gitignore` et n'est jamais commité.
- `.env.example` liste les variables attendues, sans valeur réelle.
- Aucun secret dans le code, les commentaires, les logs, la documentation ou les demandes faites à un agent.
- Un secret exposé (commité, affiché, collé dans une conversation) est considéré comme compromis : il est révoqué puis remplacé.

## Données

- Uniquement des données fictives dans le projet et dans les demandes faites aux agents.
- Aucune donnée n'est transmise à un service d'IA sans vérification de ses conditions de traitement.

## Dépendances

- Aucune dépendance ajoutée sans validation humaine.
- Avant d'en accepter une : vérifier qu'elle existe sous ce nom exact, qu'elle est maintenue et qu'elle est réellement nécessaire.

## Commandes

- Aucune commande destructive ou agissant hors du dossier du projet sans accord explicite.

## Interface web

- Une donnée saisie par un utilisateur est insérée dans la page comme du texte (`textContent`), jamais comme du HTML (`innerHTML`).
