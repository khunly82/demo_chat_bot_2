# ADR-001 — Stack du backend chatbot

Date : 2026-12-01

## Contexte

Le service doit exposer une API HTTP entre le frontend React et OpenAI, valider des entrées JSON, publier un contrat OpenAPI et permettre l'application de limites par IP. Le choix du framework Node.js a été délégué à l'IA.

## Décision

Utiliser Node.js LTS avec TypeScript et Fastify. S'appuyer sur les schémas JSON de Fastify pour valider les entrées et documenter les routes, et garder l'intégration OpenAI dans une couche serveur dédiée. Toute dépendance concrète sera vérifiée et validée avant installation.

La première version expose uniquement `GET /health` et `POST /api/chat`. L'action OpenAI autorisée est la génération d'une réponse de chat; les messages entrants utilisent les rôles `user` et `assistant`, tandis que les instructions système/développeur, le modèle, les paramètres de génération et les limites de taille/tokens sont définis côté serveur. Aucun outil ou appel arbitraire ne sera délégué au modèle.

La limite initiale est de 10 requêtes par adresse IP dans une fenêtre glissante d'une seconde. La 11e requête reçoit `429` et bloque temporairement l'adresse pendant 120 secondes. La durée doit être configurable. La résolution d'IP via proxy n'est activée que pour des proxys de confiance configurés explicitement.

## Alternatives écartées

- Express : framework éprouvé, mais Fastify est retenu pour ses schémas de validation intégrés et son adéquation avec un contrat OpenAPI.
- JavaScript sans types : écarté au profit de TypeScript pour rendre les contrats et la validation plus sûrs.
- Appel direct OpenAI depuis React : écarté car cela exposerait la clé et empêcherait l'application fiable des politiques côté serveur.

## Conséquences

- Le serveur devient l'unique détenteur de la clé OpenAI et le point d'application des règles de sécurité et de limites.
- Le frontend dépend d'un contrat OpenAPI stable, à créer et maintenir avec les routes.
- Le limiteur doit identifier correctement l'IP client sans faire confiance à des en-têtes arbitraires.
- Un stockage en mémoire ne partage pas les limites entre plusieurs processus; un stockage partagé devra être décidé avant un déploiement multi-instance.
- Le choix de versions et des dépendances demeure soumis à la validation prévue dans les règles du projet.
