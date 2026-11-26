# Rapport d’audit

Projet : `ramel-hypnose-maquette` · 26/11/2026 12:41:33 · 1 min · 3 page(s) · audit standard ciblé sur /404,/contact,/la-seance (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261126-114033-standard-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **5**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (33), balayage (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-100724-rapide-cible | rapide | /contact | toutes | 10 | 11 | 1 | échecs |
| 20261126-104811-standard | standard | toutes | toutes | 26 | 35 | 1 | échecs |
| 20261126-110936-standard | standard | toutes | toutes | 1 | 18 | 1 | échecs |
| 20261126-112951-complet-partiel | complet | toutes | mesures, ecran | 4 | 12 | 0 | échecs |
| 20261126-113732-complet-cible-partiel | complet | /,/contact,/la-seance | fichiers, mesures | 0 | 8 | 0 | complet |
| **20261126-114033-standard-cible-partiel** (celle-ci) | standard | /404,/contact,/la-seance | fichiers, mesures, ecran | 0 | 5 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (4)

- **section sans visuel** — `/contact` — section#cabinets « Les cabinets Morteau ou Maîche Morteau 8 avenue Ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#rendez-vous « Demande de rendez-vous Trois questions, puis le se » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/la-seance` — section#idees-recues « Idées reçues Ce que l'hypnose n'est pas Sous hypno » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/la-seance` — section#appel « Envie de commencer ? Un appel suffit : le secrétar » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 81 min de travail pour 115 min de budget, 51 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /contact, /la-seance.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /la-seance : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
