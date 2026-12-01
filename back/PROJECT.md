# Backend — API de chatbot

## Objectif

Fournir au frontend React une API de chatbot qui relaie de façon contrôlée les demandes vers l'API OpenAI. Le backend garde la clé API secrète, valide les entrées, limite les abus et expose un contrat documenté.

## Utilisateurs

- Le frontend React : envoyer une conversation et recevoir une réponse du chatbot sans accéder directement aux identifiants OpenAI.
- L'équipe du projet : configurer le modèle, les limites et les règles côté serveur.

## Fonctionnalités

### F1 — Répondre à une conversation

Le backend reçoit une conversation valide du frontend, applique les règles serveur et retourne la réponse générée par OpenAI avec un format stable.

Critères d'acceptation :

- [ ] Une requête valide à `POST /api/chat` retourne une réponse générée par OpenAI exploitable par le frontend.
- [ ] Le corps contient de 1 à 20 messages; chaque contenu est non vide, non blanc et limité à 4 000 caractères.
- [ ] Les corps supérieurs à 256 KiB, les champs inconnus et les entrées invalides sont rejetés avec un statut et une erreur documentés.
- [ ] Seuls les messages `user` et `assistant` sont acceptés; les instructions système/développeur, le modèle et les paramètres sont contrôlés par le serveur.
- [ ] Le backend n'effectue qu'une génération de réponse de chat; aucun outil, appel de fonction ou autre action OpenAI n'est autorisé par le client.
- [ ] Une erreur ou indisponibilité OpenAI produit une erreur contrôlée, sans divulguer la clé, les détails internes ni une réponse inventée.
- [ ] La réponse de succès utilise la forme `{ "message": { "role": "assistant", "content": "..." } }`; les erreurs utilisent `{ "error": { "code": "...", "message": "..." } }`.

### F2 — Protéger l'accès au backend

Le backend protège le service contre les rafales de requêtes et ne révèle aucun secret côté client.

Critères d'acceptation :

- [ ] La clé OpenAI est chargée côté serveur depuis l'environnement; l'application refuse de démarrer si elle est absente ou invalide.
- [ ] La 11e requête provenant d'une même IP dans une fenêtre glissante d'une seconde déclenche un rejet `429` et un blocage temporaire de cette IP pour 120 secondes.
- [ ] Les requêtes limitées et les erreurs ne journalisent ni la clé, ni le contenu sensible des conversations.
- [ ] L'adresse IP client n'est prise depuis les en-têtes de proxy que si des adresses exactes de proxys de confiance sont explicitement configurées.

### F3 — Publier le contrat API

Le backend documente ses routes et schémas pour permettre au frontend de s'intégrer sans dépendre de détails internes.

Critères d'acceptation :

- [ ] Le contrat OpenAPI décrit les routes, les formats de succès et d'erreur, ainsi que les limites d'entrée.
- [ ] Le contrat est cohérent avec les validations réellement appliquées par l'API.
- [ ] Une route de santé permet de vérifier que le backend répond sans appeler OpenAI ni exposer de configuration secrète.

## Hors périmètre

- Appeler OpenAI directement depuis le frontend.
- Exécuter des outils, fonctions, actions arbitraires ou requêtes externes à la demande du modèle.
- Gérer les comptes utilisateurs, l'authentification, la facturation ou la persistance des conversations dans la première version.
- Garantir une protection anti-abus distribuée multi-instance avant le choix et la configuration d'un stockage partagé pour le limiteur.

## Contraintes

- Runtime Node.js LTS; framework retenu : Fastify, avec TypeScript (voir `docs/decisions/ADR-001-stack-backend.md`).
- La clé OpenAI ne doit exister que dans l'environnement serveur et ne doit jamais être envoyée au frontend.
- Limite initiale : 10 requêtes par IP dans une fenêtre glissante d'une seconde; la 11e requête déclenche un `429` et un blocage temporaire de 120 secondes, configurable.
- Le serveur ne fait que l'action chatbot explicitement autorisée; modèle, instructions système, paramètres et limites de génération sont définis côté serveur.
- Le contrat OpenAPI est dans `docs/openapi.yaml`; il est aligné avec les schémas de validation du backend.
- La limite de débit s'applique à toutes les routes; son stockage en mémoire ne coordonne pas plusieurs processus.
- Toute dépendance applicative doit être validée avant ajout conformément à `docs/rules/development.md` et `docs/rules/security.md`.
