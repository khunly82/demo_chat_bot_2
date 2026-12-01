# État du projet

Dernière mise à jour : 2026-12-01

## À anticiper

- Aucune tâche planifiée. Avant un déploiement multi-instance, choisir un stockage partagé pour le limiteur.

## À faire

- Aucune tâche planifiée.

## Terminé

- [x] T0 — Cadrer le besoin, la stack cible, les règles et le plan d'actions (F1, F2, F3)
- [x] T1 — Créer le squelette Fastify/TypeScript, la configuration serveur et la route de santé (F3)
- [x] T2 — Définir les schémas de requête/réponse, le contrat OpenAPI et les erreurs du chat (F1, F3)
- [x] T3 — Ajouter l'appel serveur à OpenAI avec clé privée, modèle et limites configurés côté serveur (F1, F2)
- [x] T4 — Ajouter le limiteur par IP, le blocage temporaire et la configuration des proxys de confiance (F2)
- [x] T5 — Couvrir les cas de succès, validation, dépassement de limite et erreurs OpenAI par des tests (F1, F2, F3)
- [x] T6 — Documenter les variables d'environnement, les scripts et le démarrage effectif (F1, F2, F3)

## Points d'attention

- Le serveur HTTP, la validation du chat, l'appel OpenAI, le contrat OpenAPI et le limiteur par IP sont en place.
- L'interface Swagger permet de tester les routes en développement; elle est désactivée hors de `NODE_ENV=development`.
- `OPENAI_API_KEY` est obligatoire au démarrage; elle peut être chargée depuis `back/.env` ou l'environnement du processus.
- L'intégration OpenAI est validée par des tests simulés; aucun appel réel à OpenAI n'a été effectué pendant la vérification du démarrage.
- Le limiteur s'applique à toutes les routes et garde ses compteurs en mémoire par processus; il n'est pas partagé entre instances.
- Configurer `TRUSTED_PROXIES` uniquement avec les adresses exactes des proxys directs, si le backend est placé derrière un proxy.
- Environnement vérifié : Node.js 24.18.0; confirmer la version LTS de production au déploiement.
- Installation initiale auditée sans vulnérabilité signalée; actualiser l'audit lors des mises à jour de dépendances.
- La limite utilise une fenêtre glissante d'une seconde; la durée de blocage par défaut est de 120 secondes et devra être mesurée/ajustée selon l'usage réel.
- Une limite par IP peut affecter plusieurs utilisateurs partageant une même adresse publique (NAT); vérifier cet impact avant mise en production.
