# [Nom du projet]

[Une ou deux phrases : ce que fait l'application et pour qui.]

## Lancer le projet

<!-- À compléter après le choix de la stack (voir docs/decisions/). -->

```bash
[commande d'installation]
[commande de lancement]
```

## Configuration

Copier `.env.example` en `.env`, puis renseigner les valeurs. Le fichier `.env` n'est jamais versionné.

## Documentation du projet

| Fichier | Contenu |
|---|---|
| [PROJECT.md](PROJECT.md) | Objectif, fonctionnalités, critères d'acceptation |
| [AGENTS.md](AGENTS.md) | Instructions pour les agents de développement |
| [docs/STATUS.md](docs/STATUS.md) | État d'avancement et liste des tâches |
| [docs/HANDOFF.md](docs/HANDOFF.md) | Transmission de la dernière session de travail |
| [docs/rules/](docs/rules/) | Règles de sécurité, de développement et d'architecture |
| [docs/decisions/](docs/decisions/) | Décisions techniques (ADR) |

## Utiliser ce starter avec un agent

`AGENTS.md` est chargé automatiquement par plusieurs agents, dont GitHub Copilot dans VS Code, Cline et Kilo Code. D'autres outils utilisent leur propre fichier : Claude Code lit `CLAUDE.md`, qui peut importer `AGENTS.md` avec une ligne `@AGENTS.md`.

Le comportement exact (fichiers chargés, ordre de priorité, sous-dossiers) dépend de l'outil et de sa version : vérifiez-le dans sa documentation.
