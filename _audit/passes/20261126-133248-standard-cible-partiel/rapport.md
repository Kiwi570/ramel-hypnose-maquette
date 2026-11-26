# Rapport d’audit

Projet : `ramel-hypnose-maquette` · 26/11/2026 14:37:10 · 4 min · 2 page(s) · audit standard ciblé sur /,/la-seance (étapes : fichiers, parcours, fluidite)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261126-133248-standard-cible-partiel` · version ?v=2
- Échecs : **2**
- À regarder : **1**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), intro accélérable et passable (7), menu (1), clavier (2), liens et boutons (2), liens profonds (16), liens vers la page en cours (2), changements de hauteur (2), fluidité (4), défilement selon l’appareil (5)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-131311-standard | standard | toutes | toutes | 3 | 18 | 1 | échecs |
| **20261126-133248-standard-cible-partiel** (celle-ci) | standard | /,/la-seance | fichiers, parcours, fluidite | 2 | 1 | 0 | échecs |

## Échecs

### positions non recalculées après un changement de hauteur (2)

- **positions non recalculées après un changement de hauteur** — `/la-seance` — Vrai — décalage de 19 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/la-seance` — Vrai — décalage de 20 px _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 0 étape(s) notée(s), 0 min de travail, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /la-seance.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 431, tâche la plus longue 53 ms
- Fluidité /la-seance 1366×768 (molette) : 0 % d'images lentes sur 228, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1418, tâche la plus longue 0 ms
- Fluidité /la-seance 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/la-seance --seulement=fichiers,parcours
```
