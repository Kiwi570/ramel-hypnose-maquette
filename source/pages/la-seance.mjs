/* La séance : ouverture scindée (image à gauche), déroulé en trois temps, idées reçues raturées, tarifs, appel. */
import { html } from '../../outils/gabarit.mjs';
import { titre, appel, bandePrix } from '../gabarits/composants.mjs';

export const page = { cle: 'la-seance', fichier: 'la-seance', imagePartage: 'grok/seance-ouverture-1280.webp', apercus: [['.scindee-media', 'grok/seance-ouverture']] };

export default (c) => html`
<section class="page-tete tete-scindee" id="debut">
  ${c.media({ nom: 'grok/seance-ouverture', alt: c.s('seance.tete.alt'), cadrage: '50% 55%', priorite: true, classe: 'scindee-media', sizes: '(max-width: 760px) 100vw, 48vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="8"' })}
  <div class="scindee-texte">
    <p class="surtitre" data-anime="gsap">${c.t('seance.tete.surtitre')}</p>
    <h1 class="page-titre" data-anime="gsap"><span class="hl-masque"><span class="hl">${c.t('seance.tete.titre')}</span></span> <span class="hl-masque"><span class="hl"><em>${c.t('seance.tete.titreMot')}</em></span></span></h1>
    <div data-anime="gsap" class="tete-cote">
      <p>${c.t('seance.tete.texte')}</p>
      <div class="tete-actions">
        ${c.lien('contact', { ancre: 'rendez-vous', classe: 'bouton', texte: c.t('seance.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        <p class="tete-info" data-info-cle>${c.t('seance.tete.info')}</p>
      </div>
    </div>
  </div>
</section>

<section class="deroule section sombre" id="deroule">
  <div class="conteneur deroule-grille">
    <div class="deroule-cote">
      ${titre(c, 'seance.deroule')}
      ${c.media({ nom: 'cabinet-bureau', alt: c.s('seance.deroule.alt'), cadrage: '40% 55%', classe: 'deroule-media', ratio: '4 / 3', sizes: '(max-width: 860px) 92vw, 40vw', attrs: 'data-anime="rideau"' })}
    </div>
    <div class="deroule-corps">
      <span class="deroule-fil" aria-hidden="true" data-effet="deroule"><span></span></span>
      <ol class="deroule-liste">
      ${[1, 2, 3].map((i) => html`<li class="deroule-etape" data-anime>
        <span class="deroule-num" aria-hidden="true">${i}</span>
        <h3>${c.t(`seance.deroule.t${i}`)}</h3>
        <p>${c.t(`seance.deroule.x${i}`)}</p>
      </li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="idees section" id="idees-recues">
  <div class="conteneur">
    ${titre(c, 'seance.idees', { accent: true })}
    <p class="idees-jeu" data-anime>${c.t('seance.idees.jeu')}</p>
    <ul class="idees-liste">
      ${[1, 2, 3, 4].map((i) => html`<li class="idee" data-vf>
        <div class="idee-gauche">
          <p class="idee-recue"><span class="idee-texte">${c.t(`seance.idees.i${i}`)}</span><span class="rature" aria-hidden="true" data-effet="rature"></span><span class="rature rature-clic" aria-hidden="true"></span></p>
          <div class="vf" role="group" aria-label="${c.s('seance.idees.jeu')}">
            <button type="button" class="vf-bouton" data-vf-choix="vrai" aria-pressed="false">${c.t('seance.idees.vrai')}</button>
            <button type="button" class="vf-bouton" data-vf-choix="faux" aria-pressed="false">${c.t('seance.idees.faux')}</button>
            <span class="vf-retour" aria-live="polite" data-bien="${c.s('seance.idees.bien')}" data-non="${c.s('seance.idees.non')}"></span>
          </div>
        </div>
        <p class="idee-reponse" data-anime>${c.t(`seance.idees.r${i}`)}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="tarifs-detail section" id="tarifs">
  <div class="conteneur">
    ${titre(c, 'seance.tarifs')}
    <div class="bande-boite sombre">${bandePrix(c, { lien: false, mutuelle: false })}</div>
    <div class="mutuelle-grille" data-anime="cascade">
      ${[1, 2].map((i) => html`<div class="mutuelle"><h3>${c.t(`seance.tarifs.m${i}t`)}</h3><p>${c.t(`seance.tarifs.m${i}`)}</p></div>`)}
      <div class="mutuelle mutuelle-snh">${c.media({ nom: 'logo-snh', alt: c.s('seance.tarifs.snhAlt'), classe: 'snh-logo', sizes: '64px' })}<h3>${c.t('seance.tarifs.m3t')}</h3><p>${c.t('seance.tarifs.m3')}</p></div>
    </div>
    <div class="precaution-bloc" data-anime>
      <h3>${c.t('seance.tarifs.precautionTitre')}</h3>
      <p>${c.t('commun.precaution')}</p>
    </div>
  </div>
</section>

${appel(c, 'seance.appel')}
`;
