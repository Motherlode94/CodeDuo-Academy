# Règles du dépôt — CodeDuo Academy

## Ce dépôt

Une plateforme francophone d'initiation à l'informatique et à la programmation, pour débutants et pour le travail en binôme : cours, atelier de projet, arcade, MAO, comptes élèves et administration. Site statique avec une API (`functions/api/`), une base D1 (`migrations/`), un service temps réel pour le binôme (`services/pair-realtime/`) et un compilateur C# (`services/csharp-compiler/`).

## Avant de proposer un changement

```sh
npm test
node tests/pair-two-browsers.e2e.mjs     # deux navigateurs, Playwright installé
```

## Interdit ici

- Affaiblir une protection de l'API : vérification d'origine, rôles, limite de taille, limite de tentatives, cookie de session `HttpOnly; Secure`. `tests/security-headers.test.mjs` les surveille.
- Exécuter le code d'un élève ailleurs que dans le cadre isolé de l'atelier (`sandbox="allow-scripts"`, politique `default-src 'none'; connect-src 'none'`) ; lui donner accès au site, au réseau ou aux données d'un autre élève.
- Vrais élèves, vrais noms ou vraies adresses dans les tests, les exemples ou les captures. Le public compte des mineurs : pas de collecte au-delà de ce que le compte demande, pas de mesure d'audience.
- Journaliser un mot de passe, un jeton de session ou le code d'un élève.
- Modifier une migration déjà appliquée (WL-DATA-001) ; effacer la progression ou les projets d'un élève pour corriger un défaut.
- Charger un script, un style ou une police depuis un autre site : Prism et les polices sont servis depuis `vendor/` (WL-WEB-004).
- Écrire un script ou un `onclick="…"` dans une page : chaque page a sa politique dans `_headers`, et seules deux pages y admettent les scripts écrits dans le HTML. Une page nouvelle reçoit ses deux règles (avec et sans `.html`) ; `npm test` le vérifie.

## Autorisations

- Travail sur branche dédiée ; cinq pull requests ouvertes au plus (WL-PR-005).
- Ouvrir une PR, fusionner, modifier `main`, déployer ou toucher à Cloudflare : autorisation explicite du propriétaire (WL-PR-006).

## Règles communes

Ce dépôt suit la bible de production WarLike (dépôt `WarLike-Bible-`). Quand les capacités changent, le README et la version changent dans la même PR (WL-WORK-004).
