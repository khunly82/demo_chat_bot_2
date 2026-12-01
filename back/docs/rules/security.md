# Règles de sécurité

## Secrets

- Les secrets (clés d'API, mots de passe, jetons) sont fournis au processus serveur par l'environnement ou un gestionnaire de secrets.
- La clé OpenAI est uniquement côté backend; elle ne figure jamais dans le bundle React, les réponses HTTP, le contrat OpenAPI ou les logs.
- `.env` est listé dans `.gitignore` et n'est jamais commité.
- `.env.example` liste les variables attendues, sans valeur réelle.
- Aucun secret dans le code, les commentaires, les logs, la documentation ou les demandes faites à un agent.
- Un secret exposé (commité, affiché, collé dans une conversation) est considéré comme compromis : il est révoqué puis remplacé.
- Valider la présence des secrets au démarrage sans afficher leur valeur; échouer explicitement si la clé obligatoire manque.

## Données

- Ne journaliser ni le contenu des conversations, ni les clés, ni les en-têtes d'autorisation par défaut.
- Ne transmettre à OpenAI que les messages nécessaires à la demande; vérifier les conditions de traitement des données avant la mise en production.
- Limiter la taille du corps, le nombre de messages et les tokens générés afin de maîtriser abus, latence et coûts.
- Désactiver le stockage des réponses dans la requête OpenAI (`store: false`) tant que la persistance des conversations n'est pas dans le périmètre.

## Dépendances

- Aucune dépendance ajoutée sans validation humaine.
- Avant d'en accepter une : vérifier qu'elle existe sous ce nom exact, qu'elle est maintenue et qu'elle est réellement nécessaire.

## Commandes

- Aucune commande destructive ou agissant hors du dossier du projet sans accord explicite.

## API et anti-abus

- Appliquer une limite initiale de 10 requêtes par adresse IP et par fenêtre glissante d'une seconde; la 11e requête renvoie `429` et déclenche un blocage de 120 secondes configurable.
- N'utiliser `X-Forwarded-For` ou équivalent que lorsque les proxys de confiance sont explicitement définis; ne jamais activer aveuglément la confiance proxy.
- Retourner des erreurs génériques au client et conserver les détails techniques uniquement dans des logs expurgés.
- Autoriser uniquement le schéma de conversation prévu; le client ne peut pas fournir des instructions système, sélectionner librement un modèle ou demander l'exécution d'outils.
- Ajouter des contrôles d'origine/CORS adaptés au frontend au moment de configurer les environnements; CORS ne remplace ni authentification ni limitation de débit.
- En déploiement multi-instance, utiliser un stockage partagé pour assurer une limite cohérente; ne pas présenter un limiteur local comme une protection globale.
