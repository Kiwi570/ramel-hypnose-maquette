/* Accompagnements : grand titre puis bandeau panoramique, filtres par famille, onze fiches, coût du tabac, appel. */
import { html } from '../../outils/gabarit.mjs';
import { appel } from '../gabarits/composants.mjs';

export const page = { cle: 'accompagnements', fichier: 'accompagnements', imagePartage: 'grok/accompagnements-ouverture-1280.webp', apercus: [['.bandeau-media', 'grok/accompagnements-ouverture']] };

const POUR = { adultes: 'adultes', enfants: 'enfants', grossesse: 'grossesse' };

export default (c) => html`
<section class="page-tete tete-bandeau" id="debut">
  <div class="conteneur tete-bandeau-texte">
    <p class="surtitre" data-anime="gsap">${c.t('accompagnements.tete.surtitre')}</p>
    <h1 class="page-titre" data-anime="gsap"><span class="hl-masque"><span class="hl">${c.t('accompagnements.tete.titre')}</span></span> <span class="hl-masque"><span class="hl"><em>${c.t('accompagnements.tete.titreMot')}</em></span></span></h1>
    <div class="tete-cote" data-anime="gsap">
      <p>${c.t('accompagnements.tete.texte')}</p>
      <div class="tete-actions">
        ${c.lien('contact', { ancre: 'rendez-vous', classe: 'bouton', texte: c.t('accompagnements.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        <p class="tete-info" data-info-cle>${c.t('accompagnements.tete.info')}</p>
      </div>
    </div>
  </div>
  ${c.media({ nom: 'grok/accompagnements-ouverture', alt: c.s('accompagnements.tete.alt'), cadrage: '50% 55%', priorite: true, classe: 'bandeau-media', sizes: '100vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="8"' })}
</section>

<section class="fiches section" id="tous">
  <div class="conteneur">
    <div class="filtres" data-filtres>
      <p class="filtres-titre" id="filtres-titre">${c.t('accompagnements.filtres.titre')}</p>
      <div class="filtres-boutons" role="group" aria-labelledby="filtres-titre" data-anime="cascade">
        <button type="button" class="filtre" data-filtre="tous" aria-pressed="true">${c.t('accompagnements.filtres.tous')}</button>
        ${c.donnees.accompagnements.map((f) => html`<button type="button" class="filtre" data-filtre="${f.id}" aria-pressed="false">${f.nom}</button>`)}
      </div>
      <p class="filtres-compte" aria-live="polite" data-compte-modele="${c.s('accompagnements.filtres.compte')}">${c.s('accompagnements.filtres.compte', { n: 11 })}</p>
    </div>
    ${c.donnees.accompagnements.map((f) => html`<div class="famille-bloc" id="${f.id}" data-famille="${f.id}" data-section>
      <div class="famille-bloc-tete">
        ${c.media({ nom: f.image, alt: '', cadrage: f.cadrage, classe: 'famille-bloc-media', ratio: '4 / 5', sizes: '(max-width: 760px) 40vw, 18vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
        <div>
          <h2 data-anime="lignes">${f.nom}</h2>
          <p data-anime>${f.accroche}</p>
        </div>
      </div>
      <div class="famille-bloc-fiches" data-anime="cascade">
        ${f.themes.map((t) => html`<article class="fiche">
          <h3>${t.titre}</h3>
          <p class="fiche-pour"><span class="visuellement-cache">${c.t('accompagnements.filtres.pour')}</span>${t.pour.split(' ').map((p) => html`<span class="etiquette">${c.t('accompagnements.filtres.' + POUR[p])}</span>`)}</p>
          <p>${t.texte}</p>
          ${t.note ? html`<p class="fiche-note">${t.note}</p>` : ''}
          <p class="fiche-action">${c.lien('contact', { ancre: 'rendez-vous', params: `motif=${t.id}`, classe: 'lien-fleche', texte: c.t('commun.rendezVousPour') })}</p>
        </article>`)}
      </div>
    </div>`)}
    <p class="precaution" data-anime>${c.t('commun.precaution')}</p>
  </div>
</section>

<section class="tabac section" id="cout-du-tabac">
  <div class="conteneur tabac-grille">
    <header class="tete-section">
      <p class="surtitre" data-anime>${c.t('accompagnements.tabac.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accompagnements.tabac.titre')} <em>${c.t('accompagnements.tabac.titreMot')}</em></h2>
      <p class="tete-texte" data-anime>${c.t('accompagnements.tabac.texte')}</p>
    </header>
    <div class="tabac-outil sombre" data-tabac data-anime>
      <label class="tabac-libelle" for="tabac-jour">${c.t('accompagnements.tabac.parJour')} <output for="tabac-jour" data-tabac-jour>9,30 €</output></label>
      <input id="tabac-jour" type="range" min="2" max="30" step="0.1" value="9.3">
      <div class="tabac-jauge" aria-hidden="true" data-effet="cout-tabac"><span data-tabac-barre></span></div>
      <dl class="tabac-resultats">
        <div><dt>${c.t('accompagnements.tabac.semaine')}</dt><dd data-prix data-tabac-semaine>65 €</dd></div>
        <div><dt>${c.t('accompagnements.tabac.mois')}</dt><dd data-prix data-tabac-mois>283 €</dd></div>
        <div class="tabac-an"><dt>${c.t('accompagnements.tabac.an')}</dt><dd data-prix data-tabac-an>3 395 €</dd></div>
      </dl>
      <p class="tabac-note">${c.t('accompagnements.tabac.note')}</p>
      <p>${c.lien('contact', { ancre: 'rendez-vous', params: 'motif=tabac', classe: 'bouton bouton--clair', texte: c.t('accompagnements.tabac.action') })}</p>
    </div>
  </div>
</section>

${appel(c, 'accompagnements.appel')}
`;
