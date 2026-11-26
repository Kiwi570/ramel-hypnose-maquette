# Maquette : Laëtitia Ramel, hypnose ericksonienne (Morteau et Maîche)

Maquette en ligne : https://ramel-hypnose-maquette.vercel.app
Site actuel : https://www.cabinet-ramel-hypnose.com (Wix)

Direction artistique « Ouvrez les yeux » : le Haut-Doubs au petit matin, vu à travers un regard qui s'ouvre.
Palette : brume #EEF1EC, sapin nuit #16312C, bleu Doubs #1F5E66, lueur #E6C57A. Polices : Castoro et Hanken Grotesk (hébergées avec le site).

## Pages de la v1

| Page | Adresse | Ouverture |
|---|---|---|
| Accueil | `/` | plein cadre, l'intro ouvre les paupières sur le paysage |
| Accompagnements | `/accompagnements` | grand titre puis bandeau panoramique ; 11 fiches filtrables, coût du tabac |
| La séance | `/la-seance` | scindée, image à gauche ; déroulé, idées reçues, tarifs |
| Laëtitia Ramel | `/laetitia-ramel` | nom en très grand, portrait dans une amande ; parcours, approche, écrits |
| Contact | `/contact` | numéro en très grand et carte des deux cabinets ; demande de rendez-vous en 3 étapes (simulée) |
| 404 | `/404` | le sentier qui se perd dans la brume |

Pages du site actuel non reprises en v1 : le blog (6 articles de 2020), disponible en v2 sous forme de page Journal.

## Fiche : ce que le client doit fournir

À compléter :
- Mentions légales : nom ou raison sociale, adresse, SIRET, directrice de la publication.
- Hébergeur : Vercel Inc. (adresse à vérifier sur le site de Vercel au moment de la mise en ligne).
- Politique de confidentialité (RGPD) : données du formulaire, finalité, durée de conservation, droits.
- Assurance professionnelle (responsabilité civile) si elle souhaite l'afficher.
- Crédits des illustrations générées : les images marquées « Illustration générée » ont été créées par intelligence artificielle (Grok).

Retiré ou remplacé faute d'information :
- Horaires des cabinets (aucun horaire publié) : pas de statut « ouvert maintenant » ; le site renvoie au secrétariat.
- Durée d'une séance et nombre de séances habituel : non affichés (accompagnements, la séance).
- Témoignages : la section du site actuel est vide ; aucun avis affiché.
- Date de début d'activité : « depuis plus de 5 ans » (texte de 2019-2020) n'est pas repris.
- Logo : l'ancien bandeau (fond bleu, reflet, 555 px) est remplacé par une signature typographique (nom en Castoro et petit œil) ; à valider.

Retiré pour respecter les règles sur les allégations de santé (DGCCRF) :
- « 80 % des clients libérés après une seule séance » (tabac) : promesse de résultat.
- « L'hypno-analgésie réduirait le risque d'hémorragie » (accouchement) : allégation non sourcée.
- Kate Middleton présentée comme « épouse du prince Harry » (erreur : prince William) ; pas de célébrité.
- Vocabulaire : « séance » et « accompagnement » plutôt que « consultation », « patient » ou « traitement ».

## À la mise en ligne définitive

À retirer :
- `noindex` : balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`.
- Le formulaire simulé : brancher un vrai envoi (ou garder le téléphone seul).
- Les mentions « à compléter » du pied de page, une fois les mentions légales et la politique de confidentialité rédigées.

À garder :
- La mention « Illustration générée » sur chaque image créée par IA.
- La précaution médicale (« Les séances d'hypnose ne remplacent pas un avis médical… »).

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; accompagnements : `donnees/accompagnements.json` ; cabinets : `donnees/cabinets.json` ; questions : `donnees/faq.json`.
- Pages : `source/pages/*.mjs`, composants communs : `source/gabarits/`. Style : `assets/css/site.css`. Effets : `assets/js/site.js`.
- Régénérer les pages après chaque modification : `node outils/generer.mjs` (ne jamais modifier les `.html` à la main).
- Images : `plan-images.json`, puis le pipeline de la bibliothèque des maquettes (`images/produire.mjs`).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).
