# Architecture

## Stack

- Node.js LTS, TypeScript et Fastify : voir [ADR-001-stack-backend.md](../decisions/ADR-001-stack-backend.md).
- Contrat HTTP décrit en OpenAPI; les schémas documentés doivent correspondre aux validations exécutées.

## Organisation des fichiers

```text
src/
  app.ts                 # construction/configuration de l'application Fastify
  server.ts              # démarrage du serveur et cycle de vie
  routes/
    health.ts            # état de santé sans accès à OpenAI
    chat.ts              # contrat HTTP du chat et validation
  schemas/
    chat.ts              # schémas JSON et types de requête/réponse
  plugins/
    ip-rate-limit.ts     # limite de débit par IP
  services/
    openai.ts             # appel OpenAI, sans dépendance au transport HTTP
  config/                 # lecture et validation de la configuration
docs/
  openapi.yaml            # contrat API publié
```

## Responsabilités

- `routes/` : validation HTTP et traduction des erreurs vers les statuts publics; ne contient pas la clé ni la logique d'appel OpenAI.
- `schemas/chat.ts` : schémas JSON appliqués par Fastify pour les corps et réponses du chat, et types TypeScript associés.
- `services/openai.ts` : seul adaptateur vers OpenAI; utilise une configuration et des limites décidées côté serveur.
- `config/openai.ts` : valide la clé, le modèle, le budget de sortie et le délai d'appel au démarrage.
- `plugins/ip-rate-limit.ts` : limite les requêtes entrantes en fonction de l'adresse IP fournie par Fastify.
- `config/proxies.ts` : n'autorise les en-têtes proxy qu'en présence d'adresses exactes configurées explicitement.
- `config/rate-limit.ts` : conserve les seuils et la durée de blocage côté serveur.
- `config/` : validation au démarrage des paramètres requis; les valeurs secrètes ne sont jamais renvoyées dans l'état de santé.
- `docs/openapi.yaml` : contrat public des routes, modèles de données et erreurs.

## Règles

- `GET /health` n'appelle pas OpenAI et ne révèle ni secrets ni détails internes.
- `POST /api/chat` est la seule action OpenAI de la première version.
- Les instructions système, le modèle, les outils autorisés et les limites de génération sont contrôlés par le serveur, jamais par les champs libres du client.
- Les validations de requête et le contrat OpenAPI partagent les mêmes contraintes.
- Les détails internes et les réponses brutes d'OpenAI ne sont pas exposés au frontend.
- Les choix architecturaux structurants sont enregistrés dans `docs/decisions/`.
