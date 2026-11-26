/* Accueil : ouverture par les paupières, familles d'accompagnements, praticienne, trois temps, ce que l'on ressent,
   tarifs, cabinets, questions, appel. Ordre : ce que le visiteur cherche (mon cas, qui, comment, combien, où). */
import { html } from '../../outils/gabarit.mjs';
import { titre, carte, carteCabinets, appel } from '../gabarits/composants.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp', apercus: [['.hero-media', 'grok/accueil-ouverture']] };

export default (c) => html`
<section class="hero" id="debut" data-plein-ecran>
  ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.hero.alt'), cadrage: '50% 60%', priorite: true, classe: 'hero-media', sizes: '100vw', attrs: 'data-iris-centre' })}
  <div class="brume" aria-hidden="true" data-effet="brume" data-audit-ignorer><span class="brume-nappe brume-nappe--a"></span><span class="brume-nappe brume-nappe--b"></span></div>
  <div class="hero-texte conteneur">
    <p class="surtitre hero-surtitre" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="hl-masque"><span class="hl">${c.t('accueil.hero.titre1')}</span></span> <span class="hl-masque"><span class="hl">${c.t('accueil.hero.titre2')}</span></span> <span class="hl-masque"><span class="hl"><em>${c.t('accueil.hero.titre3')}</em></span></span></h1>
    <p class="hero-intro" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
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
    <ul class="familles-grille" data-anime="cascade">
      ${c.donnees.accompagnements.map((f) => html`<li class="famille" data-survol="incline" data-survol-force="4">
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
      ${titre(c, 'accueil.mains')}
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

<section class="tarifs section" id="tarifs">
  <div class="conteneur">
    ${titre(c, 'accueil.tarifs')}
    <div class="tarifs-grille" data-anime="cascade">
      <div class="prix-carte"><p class="prix-nom">${c.t('accueil.tarifs.adulte')}</p><p class="prix" data-prix><strong data-compteur="80">80</strong> €</p></div>
      <div class="prix-carte"><p class="prix-nom">${c.t('accueil.tarifs.enfant')}</p><p class="prix" data-prix><strong data-compteur="70">70</strong> €</p><p class="prix-note">${c.t('accueil.tarifs.enfantNote')}</p></div>
      <div class="prix-carte prix-carte--mutuelle"><p class="prix-nom">${c.t('accueil.tarifs.mutuelleTitre')}</p><p>${c.t('accueil.tarifs.mutuelle')}</p><p>${c.lien('la-seance', { ancre: 'tarifs', classe: 'lien-fleche', texte: c.t('accueil.tarifs.lien') })}</p></div>
    </div>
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
