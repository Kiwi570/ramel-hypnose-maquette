/* Accueil : ouverture par les paupières, familles d'accompagnements, praticienne, trois temps, ce que l'on ressent,
   tarifs, cabinets, questions, appel. Ordre : ce que le visiteur cherche (mon cas, qui, comment, combien, où). */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, carte, carteCabinets, appel, bandePrix } from '../gabarits/composants.mjs';

/* Trouver mon accompagnement : deux questions en pastilles, la fiche s'affiche avec un rendez-vous prérempli.
   Sans JavaScript, l'outil est masqué : les familles et les fiches restent lisibles juste en dessous. */
const POUR = { adultes: 'adultes', enfants: 'enfants', grossesse: 'grossesse' };
function orientation(c) {
  const familles = c.donnees.accompagnements;
  const themes = familles.flatMap((f) => f.themes.map((t) => ({ ...t, famille: f })));
  const profils = c.donnees.orientation.profils;
  return html`<div class="orientation" data-orientation>
  <div class="orientation-questions">
    <h3 class="orientation-titre">${c.t('accueil.orientation.titre')}</h3>
    <p class="orientation-q" id="orientation-pour">${c.t('accueil.orientation.pour')}</p>
    <div class="pastilles" role="group" aria-labelledby="orientation-pour">
      ${profils.map((p, i) => html`<button type="button" class="pastille" data-profil="${p.id}"${p.direct ? html` data-direct="${p.direct}"` : ''} aria-pressed="${i === 0 ? 'true' : 'false'}">${p.libelle}</button>`)}
    </div>
    <p class="orientation-q" id="orientation-quoi" data-quoi>${c.t('accueil.orientation.quoi')}</p>
    <div class="pastilles" role="group" aria-labelledby="orientation-quoi" data-choix>
      ${profils.flatMap((p, i) => p.choix.map((x) => html`<button type="button" class="pastille pastille--theme" data-pour-profil="${p.id}" data-theme="${x.theme}" aria-pressed="false"${i === 0 ? '' : brut(' hidden')}>${x.libelle}</button>`))}
    </div>
  </div>
  <div class="orientation-resultat sombre" role="region" aria-label="${c.s('accueil.orientation.region')}" aria-live="polite">
    <div class="orientation-fiche orientation-vide" data-resultat="vide"><p class="orientation-oeil" aria-hidden="true"></p><p>${c.t('accueil.orientation.vide')}</p><p>${c.lien('accompagnements', { classe: 'lien-fleche', texte: c.t('accueil.familles.tout') })}</p></div>
    ${themes.map((t) => html`<article class="orientation-fiche" data-resultat="${t.id}" hidden>
      <p class="surtitre">${t.famille.nom}</p>
      <h4>${t.titre}</h4>
      <p class="orientation-pour">${c.t('accueil.orientation.pourQui')} ${t.pour.split(' ').map((p) => c.s('accompagnements.filtres.' + POUR[p])).join(', ')}</p>
      <p>${t.texte}</p>
      ${t.id === 'enfants' ? html`<p class="orientation-note">${c.t('accueil.orientation.enfantNote')}</p>` : ''}
      ${t.note ? html`<p class="orientation-note">${t.note}</p>` : ''}
      <p class="orientation-actions">${c.lien('contact', { ancre: 'rendez-vous', params: `motif=${t.id}`, classe: 'bouton bouton--clair', texte: c.t('accueil.orientation.rdv') })}${c.lien('accompagnements', { ancre: t.famille.id, classe: 'lien-fleche', texte: c.t('accueil.orientation.fiche') })}</p>
    </article>`)}
  </div>
</div>`;
}

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp', apercus: [['.hero-media', 'grok/accueil-ouverture']] };

export default (c) => html`
<section class="hero" id="debut" data-plein-ecran>
  ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.hero.alt'), cadrage: '50% 60%', priorite: true, classe: 'hero-media', sizes: '100vw', attrs: 'data-iris-centre' })}
  <div class="brume" aria-hidden="true" data-effet="brume" data-audit-ignorer><span class="brume-nappe brume-nappe--a"></span><span class="brume-nappe brume-nappe--b"></span></div>
  <div class="hero-texte conteneur">
    <p class="surtitre hero-surtitre" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="hl-masque"><span class="hl">${c.t('accueil.hero.titre1')}</span></span> <span class="hl-masque"><span class="hl">${c.t('accueil.hero.titre2')}</span></span> <span class="hl-masque"><span class="hl"><em>${c.t('accueil.hero.titre3')}</em></span></span></h1>
    <p class="hero-intro" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="hero-court" data-anime="gsap">${c.t('accueil.hero.court')}</p>
    <div class="hero-actions" data-anime="gsap">
      <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}" data-action-principale data-survol="magnetique">${c.t('accueil.hero.action')}</a>
      ${c.lien('contact', { ancre: 'rendez-vous', classe: 'bouton bouton--contour', texte: c.t('accueil.hero.action2') })}
      <p class="hero-info" data-info-cle>${c.t('accueil.hero.info')}</p>
    </div>
  </div>
</section>

<section class="familles section" id="familles">
  <div class="conteneur">
    ${titre(c, 'accueil.familles', { texte: true })}
    ${orientation(c)}
    <ul class="familles-grille" data-anime="cascade">
      ${c.donnees.accompagnements.map((f) => html`<li class="famille" data-famille-carte="${f.id}" data-survol="incline" data-survol-force="4">
        <a class="famille-lien" href="${c.url('accompagnements', f.id)}" data-libelle="${c.libelle('accompagnements')}">
          ${c.media({ nom: f.image, alt: '', cadrage: f.cadrage, classe: 'famille-media', ratio: '4 / 5', sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 30vw' })}
          <span class="famille-corps">
            <span class="famille-compte">${c.s('accueil.familles.themes', { n: f.themes.length })}</span>
            <span class="famille-nom">${f.nom}</span>
            <span class="famille-themes">${f.themes.map((t) => t.titre).join(' · ')}</span>
          </span>
        </a>
      </li>`)}
    </ul>
    <p class="section-suite">${c.lien('accompagnements', { classe: 'lien-fleche', texte: c.t('accueil.familles.tout') })}</p>
  </div>
</section>

<section class="mains section sombre" id="praticienne">
  <div class="conteneur mains-grille">
    ${c.media({ nom: 'laetitia-portrait', alt: c.s('accueil.mains.alt'), cadrage: '50% 30%', classe: 'mains-media', ratio: '4 / 5', sizes: '(max-width: 760px) 92vw, 42vw', attrs: 'data-anime="rideau"' })}
    <div class="mains-texte">
      ${titre(c, 'accueil.mains', { accent: true })}
      <p data-anime>${c.t('accueil.mains.texte')}</p>
      <ul class="puces" data-anime="cascade">
        <li>${c.t('accueil.mains.p1')}</li><li>${c.t('accueil.mains.p2')}</li><li>${c.t('accueil.mains.p3')}</li>
      </ul>
      <ul class="chiffres" data-anime="cascade">
        <li><strong data-compteur="11">11</strong><span>${c.t('accueil.mains.c1')}</span></li>
        <li><strong data-compteur="2">2</strong><span>${c.t('accueil.mains.c2')}</span></li>
        <li><strong data-compteur="3">3</strong><span>${c.t('accueil.mains.c3')}</span></li>
      </ul>
      <p data-anime>${c.lien('laetitia-ramel', { classe: 'lien-fleche', texte: c.t('accueil.mains.lien') })}</p>
    </div>
  </div>
</section>

<section class="temps section" id="seance">
  <div class="conteneur temps-grille">
    <div class="temps-texte">
      ${titre(c, 'accueil.temps')}
      <ol class="temps-liste" data-anime="cascade">
        ${[1, 2, 3].map((i) => html`<li class="temps-etape" data-etape="${i}"><span class="temps-num" aria-hidden="true">${i}</span><span><strong>${c.t(`accueil.temps.t${i}`)}</strong>${c.t(`accueil.temps.x${i}`)}</span></li>`)}
      </ol>
      <p data-anime>${c.lien('la-seance', { classe: 'lien-fleche', texte: c.t('accueil.temps.lien') })}</p>
    </div>
    <svg class="temps-visuel" viewBox="0 0 400 400" role="img" aria-label="${c.s('accueil.temps.titre')} ${c.s('accueil.temps.titreMot')}" data-effet="trois-temps" data-visuel>
      <circle class="temps-cercle temps-cercle--3" cx="200" cy="200" r="180" pathLength="1"/>
      <circle class="temps-cercle temps-cercle--2" cx="200" cy="200" r="122" pathLength="1"/>
      <circle class="temps-cercle temps-cercle--1" cx="200" cy="200" r="64" pathLength="1"/>
      <circle class="temps-coeur" cx="200" cy="200" r="16"/>
    </svg>
  </div>
</section>

<section class="ressentir" id="ressentir" data-fx="plein-ecran" data-fx-depart="inset(16% 18% 16% 18% round 28px)">
  <div data-collant>
    ${c.media({ nom: 'grok/ressentir', alt: c.s('accueil.ressentir.alt'), cadrage: '50% 55%', classe: 'ressentir-media', sizes: '100vw' })}
    <p class="ressentir-mots" aria-hidden="true"><span data-fx-ecarte="g">${c.t('accueil.ressentir.gauche')}</span> <span data-fx-ecarte="d"><em>${c.t('accueil.ressentir.droite')}</em></span></p>
    <div class="ressentir-carte" data-fx-apres>
      <h2 class="visuellement-cache">${c.t('accueil.ressentir.gauche')} ${c.t('accueil.ressentir.droite')}</h2>
      <p>${c.t('accueil.ressentir.texte')}</p>
    </div>
  </div>
</section>

<section class="tarifs-bande section sombre" id="tarifs">
  <div class="conteneur tarifs-bande-grille">
    ${titre(c, 'accueil.tarifs')}
    ${bandePrix(c)}
  </div>
</section>

<section class="cabinets section" id="cabinets">
  <div class="conteneur cabinets-grille">
    <div>
      ${titre(c, 'accueil.cabinets', { texte: true })}
      <div class="cabinets-cartes" data-anime="cascade">${c.donnees.cabinets.map((x) => carte(c, x))}</div>
    </div>
    ${carteCabinets(c, 'accueil')}
  </div>
</section>

<section class="faq section" id="questions">
  <div class="conteneur faq-grille">
    ${titre(c, 'accueil.faq')}
    <div class="faq-liste" data-anime="cascade">
      ${c.donnees.faq.map((f) => html`<details class="faq-item"><summary><span>${f.q}</span><span class="faq-signe" aria-hidden="true"></span></summary><p>${f.r}</p></details>`)}
    </div>
  </div>
</section>

${appel(c, 'accueil.appel')}
`;
