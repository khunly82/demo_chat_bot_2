# Instructions pour les agents

<!-- Ce fichier est chargé automatiquement par la plupart des agents de développement.
     Il est envoyé au modèle à chaque requête : gardez-le court.
     Supprimez les commentaires une fois le fichier complété. -->

## Projet

[Une phrase sur le projet.] Les besoins détaillés sont dans `PROJECT.md`.

## Rôle

Tu assistes l'implémentation. Les besoins, les décisions techniques, la validation des modifications et la sécurité relèvent de l'humain.

## Avant chaque tâche

1. Lis `docs/STATUS.md` et, s'il est renseigné, `docs/HANDOFF.md`.
2. Lis les règles : `docs/rules/security.md`, `docs/rules/development.md`, `docs/rules/architecture.md`.
3. Propose un plan court (fichiers concernés, étapes, vérification prévue) et attends sa validation avant de modifier le code.

## Pendant la tâche

- Une seule tâche à la fois. Ne modifie que les fichiers nécessaires à cette tâche.
- Si une information manque ou si une demande contredit les règles, pose la question au lieu de supposer.
- Respecte les décisions de `docs/decisions/`. Si l'une d'elles te semble devoir changer, propose-le sans l'appliquer.

## Interdit sans accord explicite

- Ajouter, supprimer ou mettre à jour une dépendance.
- Lire, afficher ou modifier `.env` ou tout fichier contenant des secrets.
- Exécuter une commande destructive ou qui agit hors du projet (suppression récursive, `git push`, réécriture de l'historique Git).

## Commandes

<!-- À compléter après le choix de la stack. -->

- Installer : `[...]`
- Lancer : `[...]`
- Tester : `[...]`

## Fin de tâche

1. Indique ce que tu as vérifié et comment. Signale clairement ce que tu n'as pas pu vérifier.
2. Mets à jour `docs/STATUS.md`.
3. Ne fais pas de commit : l'humain relit, puis commite.
