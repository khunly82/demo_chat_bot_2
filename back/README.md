# Backend — API de chatbot

API Node.js destinée au frontend React. Elle valide les demandes de chat, applique les limites serveur et relaie uniquement les actions autorisées vers OpenAI. La clé OpenAI reste côté serveur.

## Installation et démarrage local

Prérequis : Node.js 22 ou supérieur et npm.

```powershell
npm ci
$env:NODE_ENV = "development"
npm run dev
```

Le serveur écoute sur `http://127.0.0.1:3000` par défaut. Vérifier son démarrage avec `GET /health`, qui renvoie `{"status":"ok"}`. En mode développement (`NODE_ENV=development`), l'interface Swagger est disponible sur `http://127.0.0.1:3000/documentation`; le document OpenAPI généré est à `/documentation/json`. L'interface permet d'exécuter les requêtes contre le backend local. Un `POST /api/chat` exécuté depuis Swagger appelle réellement OpenAI et consomme le quota configuré. Le contrat statique est aussi décrit dans [docs/openapi.yaml](docs/openapi.yaml).

Au démarrage, le backend charge automatiquement `back/.env`, s'il existe, avec le chargeur natif de Node.js. Le fichier doit utiliser la syntaxe `NOM=valeur`, par exemple `OPENAI_API_KEY=votre-cle`; le fichier `.env.example` est un modèle et n'est pas chargé. Les variables déjà définies dans l'environnement du processus ont priorité. Si aucun `.env` n'est présent, il faut fournir la clé par l'environnement. Pour la production, privilégier un gestionnaire de secrets ou l'environnement d'exécution de la plateforme. Ne jamais placer la clé dans le frontend, un fichier versionné ou des journaux.

## Configuration

Toutes les options se configurent par variables d'environnement du processus ou dans `back/.env` en syntaxe `NOM=valeur`. `.env.example` est un aide-mémoire; il n'est pas chargé directement.

| Variable | Obligatoire | Valeur par défaut | Contraintes et usage |
|---|---:|---|---|
| `NODE_ENV` | Non | non défini | L'interface Swagger n'est activée que lorsque la valeur est `development`. La définir à `production` au déploiement. |
| `HOST` | Non | `127.0.0.1` | Adresse d'écoute. Utiliser `0.0.0.0` dans un conteneur si le service doit être joignable hors du conteneur. |
| `PORT` | Non | `3000` | Entier de `1` à `65535`. |
| `OPENAI_API_KEY` | Oui | — | Clé privée utilisée uniquement par le backend. Chargée depuis l'environnement ou `back/.env`; le serveur refuse de démarrer si elle est absente ou vide. |
| `OPENAI_MODEL` | Non | `gpt-6.1-terra` | Identifiant du modèle; jusqu'à 64 caractères alphanumériques, `.`, `_` ou `-`. |
| `OPENAI_MAX_OUTPUT_TOKENS` | Non | `1024` | Entier de `1` à `4096`. |
| `OPENAI_TIMEOUT_MS` | Non | `30000` | Délai en millisecondes, de `1000` à `60000`. |
| `RATE_LIMIT_BLOCK_MS` | Non | `120000` | Durée du blocage après dépassement, en millisecondes, de `1000` à `3600000`. |
| `TRUSTED_PROXIES` | Non | vide | Adresses IP IPv4/IPv6 exactes des proxys directs, séparées par des virgules. Les plages CIDR sont refusées; vide signifie qu'aucun proxy n'est approuvé. |

La limite est fixe : 10 requêtes par IP dans une fenêtre glissante d'une seconde; la 11e entraîne un `429` et un blocage pour la durée `RATE_LIMIT_BLOCK_MS`. Elle s'applique à toutes les routes, y compris `/health`. Le stockage est en mémoire par processus : il ne coordonne pas plusieurs instances. `TRUSTED_PROXIES` doit contenir uniquement les adresses exactes des proxys qui se connectent directement au backend.

Les valeurs numériques invalides font échouer le démarrage avec une erreur de configuration. L'API appelle la Responses API OpenAI côté serveur avec des instructions définies côté backend, sans outils et avec `store: false`.

## Scripts npm

À exécuter depuis le dossier `back/` :

| Script | Usage |
|---|---|
| `npm run dev` | Démarre le serveur TypeScript en mode développement avec rechargement. |
| `npm test` | Compile le TypeScript puis exécute les tests Node.js. Les appels OpenAI sont simulés; ce script ne nécessite pas de vraie clé. |
| `npm run build` | Compile le serveur vers `dist/`. |
| `npm start` | Démarre le serveur compilé depuis `dist/server.js`; exécuter `npm run build` avant le premier démarrage ou après une modification. |

Pour un démarrage de production : définir `NODE_ENV=production`, installer les dépendances verrouillées avec `npm ci`, fournir les variables à l'environnement du processus, lancer `npm run build`, puis `npm start`. Le processus doit pouvoir accéder à l'API OpenAI. Après démarrage, vérifier `GET /health`. Swagger UI est désactivée en production.

## Documentation du projet

| Fichier | Contenu |
|---|---|
| [PROJECT.md](PROJECT.md) | Objectif, fonctionnalités et critères d'acceptation |
| [AGENTS.md](AGENTS.md) | Instructions de travail pour les agents |
| [docs/STATUS.md](docs/STATUS.md) | État d'avancement et plan d'actions |
| [docs/HANDOFF.md](docs/HANDOFF.md) | Transmission de la session |
| [docs/openapi.yaml](docs/openapi.yaml) | Contrat HTTP OpenAPI |
| [docs/rules/](docs/rules/) | Règles d'architecture, de développement et de sécurité |
| [docs/decisions/](docs/decisions/) | Décisions techniques (ADR) |
