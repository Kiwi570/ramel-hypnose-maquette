/* Laëtitia Ramel : nom en très grand et portrait dans une amande, parcours, approche, écrits, appel. */
import { html } from '../../outils/gabarit.mjs';
import { titre, appel } from '../gabarits/composants.mjs';

export const page = { cle: 'laetitia-ramel', fichier: 'laetitia-ramel', imagePartage: 'laetitia-portrait-1280.webp', apercus: [['.amande-media', 'laetitia-portrait']] };

export default (c) => html`
<section class="page-tete tete-nom" id="debut">
  <div class="conteneur tete-nom-grille">
    <div class="tete-nom-texte">
      <p class="surtitre" data-anime="gsap">${c.t('laetitia.tete.surtitre')}</p>
      <h1 class="nom-titre" data-anime="gsap"><span class="hl-masque"><span class="hl">${c.t('laetitia.tete.titre1')}</span></span> <span class="hl-masque"><span class="hl"><em>${c.t('laetitia.tete.titre2')}</em></span></span></h1>
      <div class="tete-cote" data-anime="gsap">
        <p>${c.t('laetitia.tete.texte')}</p>
        <div class="tete-actions">
          ${c.lien('contact', { ancre: 'rendez-vous', classe: 'bouton', texte: c.t('laetitia.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
          <p class="tete-info" data-info-cle>${c.t('laetitia.tete.info')}</p>
        </div>
      </div>
    </div>
    <div class="amande" data-effet="amande">
      ${c.media({ nom: 'laetitia-portrait', alt: c.s('laetitia.tete.alt'), cadrage: '50% 30%', priorite: true, classe: 'amande-media', sizes: '(max-width: 760px) 80vw, 40vw', attrs: 'data-iris-centre' })}
      <svg class="amande-trait" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true"><path d="M50 1 C 92 30, 92 95, 50 124 C 8 95, 8 30, 50 1 Z" pathLength="1"/></svg>
    </div>
  </div>
</section>

<section class="parcours section sombre" id="parcours">
  <div class="conteneur parcours-grille">
    <div class="parcours-image">
      ${titre(c, 'laetitia.parcours')}
      ${c.media({ nom: 'grok/laetitia-parcours', alt: c.s('laetitia.parcours.alt'), cadrage: '50% 50%', classe: 'parcours-media', ratio: '4 / 3', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' })}
    </div>
    <div class="parcours-corps">
      <span class="deroule-fil" aria-hidden="true" data-effet="parcours"><span></span></span>
      <ol class="parcours-liste">
        ${[1, 2, 3, 4, 5].map((i) => html`<li class="parcours-etape" data-anime><h3>${c.t(`laetitia.parcours.e${i}t`)}</h3><p>${c.t(`laetitia.parcours.e${i}`)}</p>${i === 5 ? html`<div class="parcours-snh">${c.media({ nom: 'logo-snh', alt: c.s('seance.tarifs.snhAlt'), sizes: '56px' })}</div>` : ''}</li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="approche section" id="approche">
  <div class="conteneur">
    ${titre(c, 'laetitia.approche')}
    <ul class="approche-grille" data-anime="cascade">
      ${[1, 2, 3].map((i) => html`<li class="approche-carte" data-survol="incline" data-survol-force="4">
        <svg class="approche-icone" viewBox="0 0 48 48" aria-hidden="true">${i === 1 ? html`<path d="M6 30 C 16 18, 32 18, 42 30"/><path d="M12 36 C 20 28, 28 28, 36 36"/>` : i === 2 ? html`<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="7"/>` : html`<path d="M24 40 C 10 30, 6 20, 14 12 C 19 8, 23 11, 24 15 C 25 11, 29 8, 34 12 C 42 20, 38 30, 24 40 Z"/>`}</svg>
        <h3>${c.t(`laetitia.approche.a${i}t`)}</h3><p>${c.t(`laetitia.approche.a${i}`)}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="ecrits section" id="ecrits">
  <div class="conteneur ecrits-grille">
    <div>
      ${titre(c, 'laetitia.ecrits', { texte: true })}
      <p data-anime><a class="lien-fleche" href="https://www.youtube.com/watch?v=bd3Dj-8J6Ng" target="_blank" rel="noopener">${c.t('laetitia.ecrits.video')} <span class="visuellement-cache">${c.t('commun.nouvelOnglet')}</span></a></p>
    </div>
    <ul class="ecrits-liste" data-anime="cascade">
      ${[1, 2, 3, 4, 5].map((i) => html`<li><span class="ecrit-titre">${c.t(`laetitia.ecrits.a${i}`)}</span><span class="ecrit-date">${c.t(`laetitia.ecrits.d${i}`)}</span></li>`)}
    </ul>
  </div>
</section>

${appel(c, 'laetitia.appel')}
`;
