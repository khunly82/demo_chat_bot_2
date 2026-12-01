# ADR-002 — Intégration serveur OpenAI

Date : 2026-12-01

## Contexte

Le backend doit générer une réponse à partir des messages validés par `POST /api/chat`, garder la clé privée et limiter les actions, coûts et délais sans ajouter de dépendance sans approbation.

## Décision

Appeler `POST https://api.openai.com/v1/responses` avec `fetch` natif de Node.js. La configuration exige `OPENAI_API_KEY`; le modèle par défaut est `gpt-6.1-terra` et peut être remplacé uniquement par `OPENAI_MODEL` côté serveur.

Les instructions sont fixes côté serveur, les outils ne sont pas transmis, `store` est désactivé et l'effort de raisonnement est limité à `low`. La sortie est limitée à 1 024 tokens par défaut (configurable entre 1 et 4 096); le délai est de 30 secondes (configurable entre 1 et 60 secondes). Aucun retry automatique n'est exécuté.

Seuls les blocs de texte de l'assistant et les refus explicites de la réponse sont retournés au frontend. Les erreurs fournisseur, réseau, délai dépassé ou réponse malformée deviennent une erreur générique `502 UPSTREAM_ERROR`; les détails journalisés sont limités à une raison et au statut HTTP, jamais à la clé, aux messages ou au corps fournisseur.

## Alternatives écartées

- SDK OpenAI : non ajouté à cette étape; le `fetch` natif évite une dépendance supplémentaire et suffit à l'endpoint de génération utilisé.
- Chat Completions : écarté au profit de Responses, recommandé dans la documentation OpenAI pour la génération de texte.
- Stockage des réponses et outils OpenAI : hors périmètre du chatbot initial.

## Conséquences

- Node.js 22+ est nécessaire pour le `fetch` et les primitives d'annulation intégrés.
- L'appel réel doit être vérifié avec une clé fournie par l'utilisateur dans son environnement; les tests du dépôt simulent l'API.
- Le modèle, ses accès et ses coûts doivent être revalidés avant le déploiement.

## Références

- [Responses API — Create a model response](https://developers.openai.com/api/reference/resources/responses/methods/create)
- [GPT-6.1 Terra](https://developers.openai.com/api/docs/models/gpt-6.1-terra)
