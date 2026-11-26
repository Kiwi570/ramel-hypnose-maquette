# Rapport d’audit

Projet : `ramel-hypnose-maquette` · 26/11/2026 12:06:33 · 18 min · 6 page(s) · audit standard

## Résumé

- Statut : **26 échec(s)**
- Passe : `20261126-104811-standard` · version ?v=1
- Échecs : **26**
- À regarder : **35**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (9), souris immobile (7), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | — dispensé | v11 : pas d'objet à manipuler obligatoire ; le calculateur du coût du tabac et la demande de rendez-vous servent le visiteur |
| 2. L’intro devient la page | ✗ absent | versObjet absent |
| 3. La transition reprend le motif | ✓ présent | voile en paupiere |
| 4. Quelque chose relie les sections et les pages | — dispensé | v11 : pas de fil décoratif ; la brume et le regard (intro, voile) relient le site |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | — dispensé | v11 : conseil seulement |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-100724-rapide-cible | rapide | /contact | toutes | 10 | 11 | 1 | échecs |
| **20261126-104811-standard** (celle-ci) | standard | toutes | toutes | 26 | 35 | 1 | échecs |

## Échecs

### textes qui se chevauchent (6)

- **textes qui se chevauchent** — `/` — section#appel > div.conteneur.appel-grille > p.appel-tel:nth-of-type(2) > a « Secrétariat et rendez-vous 06 70 02 11 36 » — avec section#appel > div.conteneur.appel-grille > p.appel-suite:nth-of-type(3) > span.email « ramel.hypnose@gmail.com » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/` — section#ressentir > div > figure.media.ressentir-media > figcaption.mention-ia « Illustration générée » — avec section#ressentir > div > div.ressentir-carte > p « L'hypnose ressemble à la rêverie d'un long trajet  » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — avec div.conteneur.introuvable-texte:nth-of-type(2) > h1.page-titre > span.hl-masque:nth-of-type(1) > span.hl « Cette page s'est perdue dans la » _(320×568 normal)_
- **textes qui se chevauchent** — `/accompagnements` — section#appel > div.conteneur.appel-grille > p.appel-tel:nth-of-type(2) > a « Secrétariat et rendez-vous 06 70 02 11 36 » — avec section#appel > div.conteneur.appel-grille > p.appel-suite:nth-of-type(3) > span.email « ramel.hypnose@gmail.com » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/la-seance` — section#appel > div.conteneur.appel-grille > p.appel-tel:nth-of-type(2) > a « Secrétariat et rendez-vous 06 70 02 11 36 » — avec section#appel > div.conteneur.appel-grille > p.appel-suite:nth-of-type(3) > span.email « ramel.hypnose@gmail.com » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/laetitia-ramel` — section#appel > div.conteneur.appel-grille > p.appel-tel:nth-of-type(2) > a « Secrétariat et rendez-vous 06 70 02 11 36 » — avec section#appel > div.conteneur.appel-grille > p.appel-suite:nth-of-type(3) > span.email « ramel.hypnose@gmail.com » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_

### élément recouvert (4)

- **élément recouvert** — `/` — section#appel > div.conteneur.appel-grille > p.appel-suite:nth-of-type(3) > a.bouton.bouton--clair « Faire une demande » — par section#appel > div.conteneur.appel-grille > p.appel-tel:nth-of-type(2) > span.souffle-halo _(768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/accompagnements` — section#appel > div.conteneur.appel-grille > p.appel-suite:nth-of-type(3) > a.bouton.bouton--clair « Faire une demande » — par section#appel > div.conteneur.appel-grille > p.appel-tel:nth-of-type(2) > span.souffle-halo _(768×1024 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/la-seance` — section#appel > div.conteneur.appel-grille > p.appel-suite:nth-of-type(3) > a.bouton.bouton--clair « Faire une demande » — par section#appel > div.conteneur.appel-grille > p.appel-tel:nth-of-type(2) > span.souffle-halo _(768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/laetitia-ramel` — section#appel > div.conteneur.appel-grille > p.appel-suite:nth-of-type(3) > a.bouton.bouton--clair « Faire une demande » — par section#appel > div.conteneur.appel-grille > p.appel-tel:nth-of-type(2) > span.souffle-halo _(768×1024 normal, 1366×768 normal, 1920×1080 normal)_

### contraste sur image (3)

- **contraste sur image** — `/` — section#debut > div.hero-texte.conteneur:nth-of-type(2) > p.surtitre.hero-surtitre:nth-of-type(1) « Hypnose ericksonienne · Morteau et Maîche » — 2.17:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/` — section#debut > div.hero-texte.conteneur:nth-of-type(2) > p.surtitre.hero-surtitre:nth-of-type(1) « Hypnose ericksonienne · Morteau et Maîche » — 4.38:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_
- **contraste sur image** — `/404` — div.conteneur.introuvable-texte:nth-of-type(2) > h1.page-titre > span.hl-masque:nth-of-type(1) > span.hl « Cette page s'est perdue dans la » — 2.55:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_

### premier écran : information clé hors de l’écran (4)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte.conteneur:nth-of-type(2) > div.hero-actions > p.hero-info « Séance adulte 80 € · enfant 70 € » _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — div.conteneur.introuvable-texte:nth-of-type(2) > div.tete-cote > div.tete-actions > p.tete-info « 06 70 02 11 36 » _(1366×768 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/la-seance` — div.scindee-texte > div.tete-cote > div.tete-actions > p.tete-info « Séance adulte 80 € · enfant 70 € » _(320×568 normal, 844×390 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/laetitia-ramel` — div.tete-nom-texte:nth-of-type(1) > div.tete-cote > div.tete-actions > p.tete-info « Morteau · Maîche · adhérente au SNH » _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (4)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.hero-texte.conteneur:nth-of-type(2) > div.hero-actions > a.bouton.bouton--clair:nth-of-type(1) « Appeler le 06 70 02 11 36 » _(1366×768 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/404` — div.conteneur.introuvable-texte:nth-of-type(2) > div.tete-cote > div.tete-actions > a.bouton.bouton--clair « Revenir à l'accueil » _(1366×768 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/la-seance` — div.scindee-texte > div.tete-cote > div.tete-actions > a.bouton « Prendre rendez-vous » _(844×390 normal)_
- **premier écran : bouton principal hors de l’écran** — `/laetitia-ramel` — div.tete-nom-texte:nth-of-type(1) > div.tete-cote > div.tete-actions > a.bouton « Prendre rendez-vous » _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### zone tactile sous 44 px (1)

- **zone tactile sous 44 px** — `/404` — div.tete-cote > div.tete-actions > p.tete-info > a « 06 70 02 11 36 » — 106 × 21 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

### ne tient pas dans l’écran (3)

- **ne tient pas dans l’écran** — `/` — section#ressentir > div > p.ressentir-mots « Un état naturel » — coupé en bas de 4 px (à 4 % de la scène) _(1000×560 épinglé, 1280×720 épinglé, 1366×768 épinglé, 1440×900 épinglé, 1920×1080 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#ressentir > div > p.ressentir-mots « Un état naturel » — coupé en bas de 4 px (à 50 % de la scène) _(1000×560 épinglé, 1280×720 épinglé, 1366×768 épinglé, 1440×900 épinglé, 1920×1080 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#ressentir > div > p.ressentir-mots « Un état naturel » — coupé en bas de 4 px (à 96 % de la scène) _(1000×560 épinglé, 1280×720 épinglé, 1366×768 épinglé, 1440×900 épinglé, 1920×1080 épinglé)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/la-seance` — section#debut.page-tete.tete-scindee — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou effet du projet marqué data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : l’intro ne finit pas sur la page (point 2) (1)

- **grille : l’intro ne finit pas sur la page (point 2)** — versObjet(tl, …) absent de assets/js : l’intro doit finir sur l’objet d’ouverture (socle : import { versObjet } from './socle/index.js')

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### section sans visuel (12)

- **section sans visuel** — `/` — section#tarifs « Tarifs Le prix d'une séance Séance adulte 80 € Séa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#questions « Questions Vous vous demandez Les séances sont-elle » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#appel « Prenez rendez-vous Le secrétariat répond pour les  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/accompagnements` — section#cout-du-tabac « Arrêter de fumer Ce que coûte le tabac Une estimat » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/accompagnements` — section#appel « Une question sur votre situation Le plus simple es » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/contact` — section#cabinets « Les cabinets Morteau ou Maîche Morteau 8 avenue Ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#rendez-vous « Demande de rendez-vous Trois questions, puis le se » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/la-seance` — section#idees-recues « Idées reçues Ce que l'hypnose n'est pas Sous hypno » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/la-seance` — section#appel « Envie de commencer ? Un appel suffit : le secrétar » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/laetitia-ramel` — section#approche « Son approche Douce, et sur mesure Douce et non dir » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/laetitia-ramel` — section#ecrits « Elle écrit Des articles pour comprendre Laëtitia a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/laetitia-ramel` — section#appel « Faire connaissance Le premier échange commence au  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (18)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > figure.media.hero-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.famille:nth-of-type(1) > a.famille-lien > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.famille:nth-of-type(2) > a.famille-lien > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.famille:nth-of-type(3) > a.famille-lien > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.famille:nth-of-type(4) > a.famille-lien > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.famille:nth-of-type(5) > a.famille-lien > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.famille:nth-of-type(6) > a.famille-lien > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#ressentir > div > figure.media.ressentir-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#debut > figure.media.bandeau-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div#habitudes > div.famille-bloc-tete:nth-of-type(1) > figure.media.famille-bloc-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div#peurs > div.famille-bloc-tete:nth-of-type(1) > figure.media.famille-bloc-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div#confiance > div.famille-bloc-tete:nth-of-type(1) > figure.media.famille-bloc-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div#epreuves > div.famille-bloc-tete:nth-of-type(1) > figure.media.famille-bloc-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div#corps > div.famille-bloc-tete:nth-of-type(1) > figure.media.famille-bloc-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — div#naissance > div.famille-bloc-tete:nth-of-type(1) > figure.media.famille-bloc-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-seance` — section#debut > figure.media.scindee-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/laetitia-ramel` — div.conteneur.parcours-grille > div.parcours-image:nth-of-type(1) > figure.media.parcours-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 86 ms (différence 34 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/accompagnements` — à 68 ms (différence 33 %) (films/retour-avant-390.png) _(390×844 retour avant)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 81 min de travail pour 115 min de budget, 51 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /accompagnements, /contact, /la-seance, /laetitia-ramel.
- Grille wouahou : point « 1. L’effet signature se manipule » dispensé (config.json) : v11 : pas d'objet à manipuler obligatoire ; le calculateur du coût du tabac et la demande de rendez-vous servent le visiteur.
- Grille wouahou : point « 4. Quelque chose relie les sections et les pages » dispensé (config.json) : v11 : pas de fil décoratif ; la brume et le regard (intro, voile) relient le site.
- Grille wouahou : point « 7. L’action principale a un retour physique » dispensé (config.json) : v11 : conseil seulement.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2760 ms depuis le premier octet
- Ouverture /accompagnements (1366×768) : 2642 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2541 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /la-seance (1366×768) : 2639 ms depuis le premier octet
- Ouverture /laetitia-ramel (1366×768) : 2616 ms depuis le premier octet
- Ouverture / (390×844) : 2770 ms depuis le premier octet
- Ouverture /accompagnements (390×844) : 2630 ms depuis le premier octet
- Ouverture /contact (390×844) : 2521 ms depuis le premier octet
- Ouverture /la-seance (390×844) : 2626 ms depuis le premier octet
- film de l'ouverture /la-seance 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /laetitia-ramel (390×844) : 2613 ms depuis le premier octet
- film de l'ouverture /laetitia-ramel 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /la-seance 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 229 images d’intro, 30 de voile et 136 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /accompagnements : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /la-seance : aucune section épinglée ou plein écran.
- Tient dans l'écran /laetitia-ramel : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 443, tâche la plus longue 0 ms
- Fluidité /accompagnements 1366×768 (molette) : 0 % d'images lentes sur 331, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 174, tâche la plus longue 0 ms
- Fluidité /la-seance 1366×768 (molette) : 0 % d'images lentes sur 214, tâche la plus longue 0 ms
- Fluidité /laetitia-ramel 1366×768 (molette) : 0 % d'images lentes sur 235, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1413, tâche la plus longue 0 ms
- Fluidité /accompagnements 390×844 (doigt) : 0 % d'images lentes sur 1335, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1397, tâche la plus longue 0 ms
- Fluidité /la-seance 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /laetitia-ramel 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Vitesse / : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /accompagnements : 0.45 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /la-seance : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /laetitia-ramel : 0.36 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/accompagnements,/la-seance,/laetitia-ramel --seulement=fichiers,mesures,ecran,mouvement
```
