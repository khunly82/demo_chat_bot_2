# ADR-003 — Limitation de débit par IP

Date : 2026-12-01

## Contexte

Le backend doit limiter les rafales de requêtes et bloquer temporairement l'adresse à l'origine d'un dépassement. L'IP client ne doit pas être contrôlable par un en-tête de proxy envoyé directement par un client.

## Décision

Appliquer à toutes les routes une fenêtre glissante de 1 seconde, avec 10 requêtes admises. La 11e déclenche `429`, le header `Retry-After` et un blocage de 120 secondes par défaut, configurable via `RATE_LIMIT_BLOCK_MS` (1 seconde à 1 heure).

La première version utilise une table en mémoire par processus, nettoyée périodiquement. `TRUSTED_PROXIES` est vide par défaut et n'accepte que des adresses IP IPv4/IPv6 exactes; seules ces adresses peuvent transmettre l'IP client via les en-têtes proxy. Les CIDR sont refusés afin d'éviter une confiance réseau implicite.

## Alternatives écartées

- Confiance proxy activée pour tous les relais : écartée, car un client pourrait falsifier `X-Forwarded-For`.
- Limiteur à fenêtre fixe : écarté au profit d'une fenêtre glissante qui traite plus régulièrement les rafales autour des frontières de fenêtre.
- Stockage partagé : reporté jusqu'au choix du déploiement multi-instance; la limite locale n'est pas globale.

## Conséquences

- Les routes de santé et de chat consomment le même quota par IP.
- Les utilisateurs partageant une IP publique partagent aussi le quota.
- Chaque processus possède son propre compteur; utiliser un stockage partagé avant de déployer plusieurs instances derrière un répartiteur.
- Une configuration `TRUSTED_PROXIES` incorrecte peut attribuer une IP client erronée; fournir uniquement les adresses réelles des proxys directs.
