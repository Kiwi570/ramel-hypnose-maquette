/* Contact : numéro en très grand et carte des deux cabinets, adresses et accès, demande de rendez-vous par étapes. */
import { html } from '../../outils/gabarit.mjs';
import { titre, carte, carteCabinets } from '../gabarits/composants.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'cabinet-bureau-1024.webp' };

const icone = (d) => html`<svg class="fpe__icone" viewBox="0 0 34 34" aria-hidden="true"><path d="${d}"/></svg>`;
const ICONES = {
  tabac: 'M5 22 H 25 M5 18 H 25 V 22 M28 16 C 30 13, 26 11, 28 8',
  poids: 'M6 26 H 28 M17 26 V 8 M9 12 H 25 M9 12 L 5 20 H 13 Z M25 12 L 21 20 H 29 Z',
  phobies: 'M17 5 C 24 10, 24 24, 17 29 C 10 24, 10 10, 17 5 Z',
  estime: 'M17 4 L 21 13 L 30 14 L 23 20 L 25 29 L 17 24 L 9 29 L 11 20 L 4 14 L 13 13 Z',
  performances: 'M6 28 L 13 18 L 19 23 L 28 8 M22 8 H 28 V 14',
  deuil: 'M17 29 V 14 M17 14 C 11 14, 8 9, 9 5 C 14 5, 17 9, 17 14 C 17 9, 20 5, 25 5 C 26 9, 23 14, 17 14',
  metaphore: 'M4 17 C 10 7, 24 7, 30 17 C 24 27, 10 27, 4 17 Z M17 13 A 4 4 0 1 0 17.01 13',
  douleurs: 'M17 29 C 8 22, 4 15, 8 9 C 11 5, 15 7, 17 10 C 19 7, 23 5, 26 9 C 30 15, 26 22, 17 29 Z',
  accouchement: 'M17 6 A 5 5 0 1 0 17.01 6 M10 29 C 10 20, 13 16, 17 16 C 21 16, 24 20, 24 29',
  fiv: 'M17 28 C 9 22, 7 14, 12 9 C 15 7, 17 9, 17 12 C 17 9, 19 7, 22 9 C 27 14, 25 22, 17 28 Z',
  enfants: 'M17 10 A 4 4 0 1 0 17.01 10 M11 29 L 13 18 H 21 L 23 29 M8 18 H 26',
  autre: 'M8 17 H 26 M17 8 V 26',
};

export default (c) => {
  const themes = c.donnees.accompagnements.flatMap((f) => f.themes);
  return html`
<section class="page-tete tete-contact sombre" id="debut">
  <div class="conteneur tete-contact-grille">
    <div class="tete-contact-texte">
      <p class="surtitre" data-anime="gsap">${c.t('contact.tete.surtitre')}</p>
      <h1 class="tel-titre" data-anime="gsap"><span class="hl-masque"><span class="hl"><a href="tel:${c.site.contact.telephoneLien}">${c.t('contact.tete.titre')}</a></span></span></h1>
      <div class="tete-cote" data-anime="gsap">
        <p>${c.t('contact.tete.texte')}</p>
        <p class="tete-email">${c.t('contact.tete.email')} <span class="email">${c.site.contact.email}</span></p>
        <div class="tete-actions">
          <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}" data-action-principale data-survol="magnetique">${c.t('contact.tete.action')}</a>
          <p class="tete-info" data-info-cle>${c.t('contact.tete.info')}</p>
        </div>
      </div>
    </div>
    ${carteCabinets(c, 'contact', { objet: true })}
  </div>
</section>

<section class="cabinets section" id="cabinets">
  <div class="conteneur">
    ${titre(c, 'contact.cabinets')}
    <div class="cabinets-cartes cabinets-cartes--larges" data-anime="cascade">${c.donnees.cabinets.map((x) => carte(c, x))}</div>
  </div>
</section>

<section class="demande section" id="rendez-vous">
  <div class="conteneur demande-grille">
    <header class="tete-section">
      <p class="surtitre" data-anime>${c.t('contact.formulaire.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('contact.formulaire.titre')} <em>${c.t('contact.formulaire.titreMot')}</em></h2>
      <p class="tete-texte" data-anime>${c.t('contact.formulaire.texte')}</p>
    </header>
    <div class="fpe" data-module="formulaire-par-etapes" data-anime>
      <div class="fpe__carton">
        <form class="fpe__form" novalidate data-formulaire-rdv>
          <fieldset class="fpe__etape" data-etape="${c.s('contact.formulaire.e1')}">
            <legend class="fpe__legende"><span class="fpe__titre" tabindex="-1">${c.t('contact.formulaire.q1')}</span></legend>
            <div class="fpe__groupe fpe__cartes" data-libelle="${c.s('contact.formulaire.e1')}">
              ${themes.map((t) => html`<label class="fpe__carte"><input type="radio" name="motif" value="${t.id}" required>${icone(ICONES[t.id] || ICONES.autre)}<span class="fpe__carte-titre">${t.titre}</span></label>`)}
              <label class="fpe__carte"><input type="radio" name="motif" value="autre" required>${icone(ICONES.autre)}<span class="fpe__carte-titre">${c.t('contact.formulaire.autre')}</span></label>
            </div>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('contact.formulaire.e2')}">
            <legend class="fpe__legende"><span class="fpe__titre" tabindex="-1">${c.t('contact.formulaire.q2')}</span></legend>
            <p class="fpe__sous">${c.t('contact.formulaire.cabinet')}</p>
            <div class="fpe__groupe fpe__puces" data-libelle="${c.s('contact.formulaire.cabinet')}">
              ${c.donnees.cabinets.map((x) => html`<label class="fpe__puce"><input type="radio" name="cabinet" value="${x.id}" required>${x.ville}</label>`)}
              <label class="fpe__puce"><input type="radio" name="cabinet" value="indifferent" required>${c.t('contact.formulaire.indifferent')}</label>
            </div>
            <p class="fpe__sous">${c.t('contact.formulaire.pourQui')}</p>
            <div class="fpe__groupe fpe__puces" data-libelle="${c.s('contact.formulaire.pourQui')}">
              <label class="fpe__puce"><input type="radio" name="pour" value="adulte" required>${c.t('contact.formulaire.adulte')} · ${c.t('contact.formulaire.adulteNote')}</label>
              <label class="fpe__puce"><input type="radio" name="pour" value="enfant" required>${c.t('contact.formulaire.enfant')} · ${c.t('contact.formulaire.enfantNote')}</label>
            </div>
            <p class="fpe__sous">${c.t('contact.formulaire.creneau')}</p>
            <div class="fpe__groupe fpe__puces" data-libelle="${c.s('contact.formulaire.creneau')}">
              <label class="fpe__puce"><input type="radio" name="creneau" value="matin">${c.t('contact.formulaire.matin')}</label>
              <label class="fpe__puce"><input type="radio" name="creneau" value="apres-midi">${c.t('contact.formulaire.apresMidi')}</label>
              <label class="fpe__puce"><input type="radio" name="creneau" value="indifferent">${c.t('contact.formulaire.indiffCreneau')}</label>
            </div>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('contact.formulaire.e3')}">
            <legend class="fpe__legende"><span class="fpe__titre" tabindex="-1">${c.t('contact.formulaire.q3')}</span></legend>
            <div class="fpe__champs">
              <div class="fpe__champ"><label for="rdv-nom">${c.t('contact.formulaire.nom')}</label><input id="rdv-nom" name="nom" autocomplete="name" required minlength="2"></div>
              <div class="fpe__champ"><label for="rdv-tel">${c.t('contact.formulaire.tel')}</label><input id="rdv-tel" name="tel" type="tel" autocomplete="tel" required pattern="[0-9 +().-]{10,}"></div>
              <div class="fpe__champ"><label for="rdv-email">${c.t('contact.formulaire.email')}</label><input id="rdv-email" name="email" type="email" autocomplete="email"></div>
              <div class="fpe__champ fpe__champ--large"><label for="rdv-message">${c.t('contact.formulaire.message')}</label><textarea id="rdv-message" name="message" rows="3"></textarea></div>
            </div>
            <label class="fpe__case"><input type="checkbox" name="accord" required data-hors-recap><span>${c.t('contact.formulaire.accord')}</span></label>
            <p class="fpe__aide">${c.t('contact.formulaire.donnees')}</p>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('contact.formulaire.e4')}" data-recap>
            <legend class="fpe__legende"><span class="fpe__titre" tabindex="-1">${c.t('contact.formulaire.q4')}</span></legend>
            <div class="fpe__recap"></div>
          </fieldset>
          <div class="fpe__nav">
            <button type="button" class="bouton bouton--contour" data-precedent>${c.t('contact.formulaire.retour')}</button>
            <button type="button" class="bouton" data-suivant>${c.t('contact.formulaire.continuer')}</button>
            <button type="submit" class="bouton">${c.t('contact.formulaire.envoyer')}</button>
          </div>
        </form>
        <div class="fpe__fin" hidden tabindex="-1">
          <p class="fpe__fin-titre">${c.t('contact.formulaire.merci')}</p>
          <p>${c.t('contact.formulaire.fin')}</p>
          <p data-resume></p>
          <button type="button" class="bouton bouton--contour" data-recommencer>${c.t('contact.formulaire.recommencer')}</button>
        </div>
      </div>
    </div>
  </div>
</section>
`;
};
