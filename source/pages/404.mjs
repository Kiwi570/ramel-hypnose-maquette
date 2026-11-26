/* Page 404 : le sentier qui se perd dans la brume. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false, apercus: [['.introuvable-media', 'grok/404']] };

export default (c) => html`
<section class="introuvable" id="debut" data-plein-ecran>
  ${c.media({ nom: 'grok/404', alt: c.s('introuvable.alt'), cadrage: '50% 60%', priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-iris-centre data-fx="zoom" data-fx-force="10"' })}
  <div class="brume" aria-hidden="true" data-effet="brume" data-audit-ignorer><span class="brume-nappe brume-nappe--a"></span><span class="brume-nappe brume-nappe--b"></span></div>
  <div class="conteneur introuvable-texte">
    <h1 class="page-titre" data-anime="gsap"><span class="hl-masque"><span class="hl">${c.t('introuvable.titre')}</span></span> <span class="hl-masque"><span class="hl"><em>${c.t('introuvable.titreMot')}</em></span></span></h1>
    <div class="tete-cote" data-anime="gsap">
      <p>${c.t('introuvable.texte')}</p>
      <div class="tete-actions">
        ${c.lien('accueil', { classe: 'bouton bouton--clair', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}
        <p class="tete-info" data-info-cle><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
      </div>
    </div>
  </div>
</section>
`;
