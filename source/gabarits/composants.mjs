/* Composants communs aux pages : titre de section, carte d'un cabinet, carte des deux cabinets, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Titre de section : surtitre, titre avec un mot en italique, texte facultatif. */
export function titre(c, base, { texte = false, niveau = 'h2', classe = '', accent = false } = {}) {
  const h = niveau;
  /* Le mot en italique coloré est réservé aux ouvertures et à quelques temps forts (accent: true). */
  return html`<header class="tete-section ${classe}">
  <p class="surtitre" data-anime>${c.t(`${base}.surtitre`)}</p>
  ${brut(`<${h} data-anime="lignes">`)}${c.t(`${base}.titre`)} ${accent ? html`<em>${c.t(`${base}.titreMot`)}</em>` : c.t(`${base}.titreMot`)}${brut(`</${h}>`)}
  ${texte ? html`<p class="tete-texte" data-anime>${c.t(`${base}.texte`)}</p>` : ''}
</header>`;
}

export const tel = (c, classe = '') => html`<a class="${classe}" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>`;

/* Carte d'un cabinet : adresse, repère d'accès, itinéraire (nouvel onglet). */
export function carte(c, x) {
  return html`<article class="cabinet" id="cabinet-${x.id}">
  <h3>${x.ville}</h3>
  <p class="cabinet-adresse">${x.rue}<br>${x.cp}</p>
  <p class="cabinet-repere">${x.repere}</p>
  <p><a class="lien-fleche" href="${x.carte}" target="_blank" rel="noopener">${c.t('commun.itineraire')} ${x.ville} <span class="visuellement-cache">${c.t('commun.nouvelOnglet')}</span></a></p>
</article>`;
}

/* Carte des deux cabinets : projection simple des coordonnées réelles (longitude corrigée par cos(latitude)).
   Les courbes de niveau sont décoratives ; la Suisse est indiquée par une flèche, sans tracé de frontière. */
const LON0 = 6.4, LAT0 = 47.35, K = 1470, COS = Math.cos((47.15 * Math.PI) / 180);
const projeter = (lon, lat) => [Math.round((lon - LON0) * COS * K), Math.round((LAT0 - lat) * K)];

export function carteCabinets(c, ou, { objet = false } = {}) {
  const pts = c.donnees.cabinets.map((x) => ({ ...x, p: projeter(x.lon, x.lat) }));
  const [a, b] = pts;
  const milieu = [(a.p[0] + b.p[0]) / 2 - 60, (a.p[1] + b.p[1]) / 2 - 20];
  const niveaux = [
    'M40 120 C 140 60, 300 90, 380 60 S 560 70, 590 140',
    'M20 260 C 120 210, 220 250, 320 220 S 520 200, 600 250',
    'M10 380 C 110 340, 240 380, 330 350 S 500 330, 600 370',
    'M30 520 C 160 470, 260 520, 380 490 S 540 470, 600 500',
    'M120 590 C 200 560, 300 575, 420 555',
    'M0 60 C 90 30, 200 50, 280 20',
    'M60 190 C 150 150, 260 180, 360 150 S 500 140, 600 180',
    'M0 450 C 100 420, 200 450, 300 430 S 470 410, 600 440',
    'M200 330 C 230 300, 290 300, 300 330 C 310 360, 250 370, 200 330 Z',
    'M420 420 C 450 395, 510 400, 515 430 C 520 460, 455 465, 420 420 Z',
  ];
  return html`<figure class="carte-cabinets carte-cabinets--${ou}" data-visuel${objet ? brut(' data-iris-centre') : ''}>
  <svg viewBox="0 0 600 590" role="img" aria-labelledby="carte-${ou}-titre" data-fx="trace">
    <title id="carte-${ou}-titre">${c.t('accueil.cabinets.carteTitre')}</title>
    <g class="carte-niveaux">${niveaux.map((d) => html`<path d="${d}" data-fx-trait/>`)}</g>
    <path class="carte-trajet" data-effet="carte-cabinets" d="M${a.p[0]} ${a.p[1]} Q ${milieu[0]} ${milieu[1]} ${b.p[0]} ${b.p[1]}" pathLength="1"/>
    ${pts.map((x) => html`<g class="carte-point" transform="translate(${x.p[0]} ${x.p[1]})">
      <circle class="carte-halo" r="26"/><circle class="carte-pastille" r="11"/>
      <text class="carte-ville" x="${x.id === 'maiche' ? 20 : -20}" y="-20" text-anchor="${x.id === 'maiche' ? 'start' : 'end'}" data-repere>${x.ville}</text>
    </g>`)}
    <g class="carte-suisse"><text x="585" y="292" text-anchor="end">${c.t('accueil.cabinets.suisse')}</text><path d="M515 310 H 585 M573 302 L 585 310 L 573 318"/></g>
  </svg>
</figure>`;
}

/* Appel final : téléphone en grand, halo qui respire, e-mail en texte, demande en ligne. */
export function appel(c, base) {
  return html`<section class="appel sombre" id="appel">
  <div class="conteneur appel-grille">
    <h2 data-anime="lignes">${c.t(`${base}.titre`)} <em>${c.t(`${base}.titreMot`)}</em></h2>
    <p class="appel-texte" data-anime>${c.t(`${base}.texte`)}</p>
    <p class="appel-tel" data-effet="souffle"><span class="souffle-halo" aria-hidden="true" data-audit-ignorer></span><a href="tel:${c.site.contact.telephoneLien}" data-survol="magnetique"><span class="appel-tel-libelle">${c.t('commun.secretariat')}</span>${c.site.contact.telephone}</a></p>
    <p class="appel-suite" data-anime><span class="email">${c.site.contact.email}</span>${c.lien('contact', { ancre: 'rendez-vous', classe: 'bouton bouton--clair', texte: c.t('accueil.appel.demande') })}</p>
  </div>
</section>`;
}

/* Tarifs en une bande : deux prix en très grand, la mutuelle à côté. */
export function bandePrix(c, { lien = true, mutuelle = true } = {}) {
  return html`<div class="bande-prix" data-anime="cascade">
  <p class="bande-item"><span class="bande-nom">${c.t('commun.prix.adulte')}</span><strong class="bande-montant" data-prix><span data-compteur="80">80</span> €</strong></p>
  <p class="bande-item"><span class="bande-nom">${c.t('commun.prix.enfant')}<small>${c.t('commun.prix.enfantNote')}</small></span><strong class="bande-montant" data-prix><span data-compteur="70">70</span> €</strong></p>
  ${mutuelle ? html`<div class="bande-mutuelle"><p>${c.t('commun.prix.mutuelle')}</p>${lien ? html`<p>${c.lien('la-seance', { ancre: 'tarifs', classe: 'lien-fleche', texte: c.t('accueil.tarifs.lien') })}</p>` : ''}</div>` : ''}
</div>`;
}
