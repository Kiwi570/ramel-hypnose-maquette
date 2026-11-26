/* Effets propres au cabinet Ramel (direction « Ouvrez les yeux »). Le socle gère l'ouverture, le voile, l'en-tête,
   le menu, les mesures et la bibliothèque d'effets (lignes, cascade, rideau, parallaxe, zoom, trace, plein écran,
   compteurs, magnétique, incline). Effets du plan, marqués data-effet :
   paupieres (intro), brume, trois-temps, carte-cabinets, souffle, deroule, parcours, rature, amande, cout-tabac. */
import { demarrer, boucle, centreOuverture, poserAmande, quand, aller } from './socle/index.js?v=2';
import { init as initFormulaire } from './fpe.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ordi = () => window.matchMedia('(min-width: 761px)').matches;

/* ---------- Ouverture de chaque page : lignes du titre et éléments data-anime="gsap" ---------- */
const lignes = () => $$('main [data-anime="gsap"] .hl');
const blocs = () => $$('main [data-anime="gsap"]').filter((el) => !el.querySelector('.hl'));
const titres = () => $$('main [data-anime="gsap"]').filter((el) => el.querySelector('.hl'));

function ouverturePage(tl, t0) {
  const l = lignes(), b = blocs(), h = titres();
  if (h.length) tl.set(h, { opacity: 1 }, t0);
  if (l.length) tl.fromTo(l, { yPercent: 140, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, stagger: 0.09, ease: 'power3.out' }, t0);
  if (b.length) tl.fromTo(b, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, t0 + 0.2);
  return tl;
}

function etatFinalOuverture() {
  if (!gsap) return;
  gsap.set(lignes(), { yPercent: 0, y: 0 });
  gsap.set($$('main [data-anime="gsap"]'), { opacity: 1, y: 0 });
  $$('main [data-anime="gsap"]').forEach((el) => el.classList.add('vu'));
  const img = $('.hero-media img');
  if (img) gsap.set(img, { scale: 1 });
  const trait = $('.amande-trait path');
  if (trait) gsap.set(trait, { strokeDashoffset: 0 });
  $$('.carte-cabinets--contact').forEach((fig) => {
    gsap.set(fig.querySelectorAll('.carte-pastille, .carte-ville'), { opacity: 1, scale: 1 });
    gsap.set(fig.querySelectorAll('.carte-trajet'), { strokeDashoffset: 0 });
  });
}

/* ---------- Intro : « Fermez les yeux. », une fente de lumière, un clignement, puis le regard s'ouvre ---------- */
function jouer() {
  if (!gsap) return null;
  const panneau = $('[data-ouverture]');
  const c = centreOuverture('[data-iris-centre]');
  const regard = { p: 0 };
  const poser = () => poserAmande(panneau, c, regard.p);
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
  tl.fromTo('.ouverture-ligne', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0)
    .fromTo('.ouverture-nom, .ouverture-logo', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.05)
    .to('.ouverture-ligne, .ouverture-nom, .ouverture-logo', { opacity: 0, duration: 0.22 }, 0.62)
    .call(poser, null, 0.78)
    .to(regard, { p: 0.045, duration: 0.3, ease: 'sine.inOut', onUpdate: poser }, 0.8)
    .to(regard, { p: 0.004, duration: 0.14, ease: 'power2.in', onUpdate: poser }, 1.1)
    .to(regard, { p: 1, duration: 0.85, ease: 'power2.inOut', onUpdate: poser }, 1.26);
  const img = $('.hero-media img');
  if (img) tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.6, ease: 'power2.out' }, 0.8);
  const nappes = $$('.brume-nappe');
  if (nappes.length) tl.fromTo(nappes, { xPercent: -6 }, { xPercent: 0, duration: 1.6, ease: 'sine.out' }, 0.8);
  const trait = $('.amande-trait path');
  if (trait) tl.fromTo(trait, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.0, ease: 'power2.inOut' }, 1.4);
  ouverturePage(tl, 1.55);
  tl.call(() => cartePremierEcran(), null, 1.6);
  return tl;
}

/* Arrivée par un lien interne : le voile se retire (clignement), le premier écran se met en place. */
function arrivee() {
  if (!gsap) return;
  const tl = gsap.timeline();
  ouverturePage(tl, 0.12);
  const trait = $('.amande-trait path');
  if (trait) tl.fromTo(trait, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.0, ease: 'power2.inOut' }, 0.1);
  cartePremierEcran(0.3);
}

/* ---------- Brume : nappes qui montent et glissent au défilement ---------- */
function brume() {
  $$('[data-effet="brume"]').forEach((b) => {
    const section = b.parentElement;
    const [a, z] = b.querySelectorAll('.brume-nappe');
    const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.8 } });
    tl.fromTo(b, { yPercent: 0 }, { yPercent: -18, ease: 'none' }, 0);
    if (a) tl.fromTo(a, { x: 0 }, { x: () => window.innerWidth * 0.08, ease: 'none' }, 0);
    if (z) tl.fromTo(z, { x: 0 }, { x: () => -window.innerWidth * 0.06, ease: 'none' }, 0);
    /* Dérive lente des nappes, même sans défilement (boucle arrêtée hors de l'écran). */
    const nappes = [...b.querySelectorAll('.brume-nappe')];
    boucle(b, (dt, t) => {
      nappes.forEach((n, i) => {
        n.style.translate = `${(Math.sin(t / (5 + i * 2) + i * 2) * 7).toFixed(2)}% ${(Math.sin(t / (4 + i * 2)) * 10).toFixed(2)}%`;
        n.style.opacity = (0.45 + 0.25 * Math.sin(t / (3.5 + i))).toFixed(3);
      });
    });
  });
}

/* ---------- Respiration de l'image d'ouverture : elle se resserre et se relâche très lentement (propriété scale,
   distincte de la transformation de l'intro) ; elle démarre une fois l'ouverture finie. ---------- */
function respiration() {
  const img = $('.hero-media img, .introuvable-media img');
  if (!img) return;
  const fig = img.closest('figure');
  quand('pret', () => {
    boucle(fig, (dt, t) => { img.style.scale = (1.035 + 0.035 * Math.sin((t * 2 * Math.PI) / 12 - Math.PI / 2)).toFixed(4); });
  });
}

/* ---------- Trois temps : trois cercles qui se tracent, l'étape en cours s'allume ---------- */
function troisTemps() {
  const svg = $('[data-effet="trois-temps"]');
  if (!svg) return;
  const section = svg.closest('section');
  const cercles = ['.temps-cercle--3', '.temps-cercle--2', '.temps-cercle--1'].map((s) => svg.querySelector(s));
  const etapes = $$('.temps-etape', section);
  const coeur = svg.querySelector('.temps-coeur');
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section, start: 'top 75%', end: 'bottom 70%', scrub: 0.6,
      onUpdate: (st) => {
        const n = Math.min(3, Math.floor(st.progress * 3.2));
        etapes.forEach((e, i) => e.classList.toggle('actif', i < n));
      },
    },
  });
  cercles.forEach((cl, i) => tl.fromTo(cl, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1 }, i));
  if (coeur) tl.fromTo(coeur, { scale: 0.4 }, { scale: 1.25, ease: 'none', duration: 3, svgOrigin: '200 200' }, 0);
}

/* ---------- Carte des cabinets : le trajet se trace, les repères se posent, les halos respirent ---------- */
const enTete = (fig) => fig.classList.contains('carte-cabinets--contact');
function carteCabinets() {
  $$('.carte-cabinets').forEach((fig) => {
    const trajet = fig.querySelector('.carte-trajet');
    if (enTete(fig)) {
      /* Carte du premier écran (contact) : posée à la fin de l'ouverture, puis elle remonte au défilement. */
      gsap.fromTo(fig, { yPercent: 0 }, { yPercent: -7, ease: 'none', scrollTrigger: { trigger: fig.closest('section'), start: 'top top', end: 'bottom top', scrub: 0.6 } });
    } else {
      if (trajet) gsap.fromTo(trajet, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: fig, start: 'top 95%', end: 'center 60%', scrub: 0.6 } });
      $$('.carte-point', fig).forEach((g, i) => {
        gsap.fromTo(g.querySelectorAll('.carte-pastille, .carte-ville'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.7, delay: 0.15 * i, ease: 'back.out(2)', scrollTrigger: { trigger: fig, start: 'top 92%', once: true } });
      });
    }
    const halos = $$('.carte-halo', fig);
    boucle(fig, (dt, t) => {
      halos.forEach((h, i) => {
        const s = 1 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.2 + i * 1.6));
        h.setAttribute('transform', `scale(${s.toFixed(3)})`);
      });
    });
  });
}
function cartePremierEcran(delai = 0) {
  if (!gsap) return;
  $$('.carte-cabinets').filter(enTete).forEach((fig) => {
    const trajet = fig.querySelector('.carte-trajet');
    $$('.carte-point', fig).forEach((g, i) => {
      gsap.fromTo(g.querySelectorAll('.carte-pastille, .carte-ville'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.7, delay: delai + 0.15 * i, ease: 'back.out(2)' });
    });
    if (trajet) gsap.fromTo(trajet, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, delay: delai + 0.3, ease: 'power2.inOut' });
  });
}

/* ---------- Souffle : halo qui respire lentement autour du numéro (six respirations par minute) ---------- */
function souffle() {
  $$('[data-effet="souffle"]').forEach((el) => {
    const halo = el.querySelector('.souffle-halo');
    if (!halo) return;
    boucle(el, (dt, t) => {
      const r = 0.5 - 0.5 * Math.cos((t * 2 * Math.PI) / 10);
      halo.style.transform = `scale(${(0.82 + 0.3 * r).toFixed(3)})`;
      halo.style.opacity = (0.55 + 0.45 * r).toFixed(3);
    });
  });
}

/* ---------- Fil du déroulé et du parcours : il descend avec la lecture ---------- */
function fils() {
  $$('[data-effet="deroule"], [data-effet="parcours"]').forEach((fil) => {
    const trait = fil.querySelector('span');
    const corps = fil.parentElement;
    gsap.fromTo(trait, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: corps, start: 'top 70%', end: 'bottom 65%', scrub: 0.5 } });
    gsap.fromTo(fil, { opacity: 0.4 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: corps, start: 'top 80%', end: 'top 50%', scrub: true } });
  });
}

/* ---------- Idées reçues : chaque idée se fait rayer en arrivant ---------- */
function ratures() {
  $$('[data-effet="rature"]').forEach((r) => {
    const ligne = r.closest('.idee');
    gsap.fromTo(r, { scaleX: 0 }, { scaleX: 1, ease: 'power1.inOut', scrollTrigger: { trigger: ligne, start: 'top 82%', end: 'top 52%', scrub: 0.5 } });
  });
}

/* ---------- Vrai ou faux ? Le visiteur répond d'un toucher ; la rature et la réponse sont là de toute façon ---------- */
function vraiFaux() {
  $$('[data-vf]').forEach((ligne) => {
    const boutons = $$('[data-vf-choix]', ligne);
    const retour = ligne.querySelector('.vf-retour');
    const rature = ligne.querySelector('.rature-clic');
    boutons.forEach((b) => b.addEventListener('click', () => {
      boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const bien = b.dataset.vfChoix === 'faux';
      retour.textContent = bien ? retour.dataset.bien : retour.dataset.non;
      ligne.classList.toggle('vf-bien', bien);
      ligne.classList.toggle('vf-non', !bien);
      /* Une seconde rature, propre au clic : celle du défilement et son déclencheur restent en place. */
      if (!ligne.dataset.vfFait) { ligne.dataset.vfFait = '1'; gsap.fromTo(rature, { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }); }
      gsap.fromTo(retour, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 });
    }));
  });
}

/* ---------- Amande du portrait : elle monte doucement au défilement ---------- */
function amande() {
  const a = $('[data-effet="amande"]');
  if (!a) return;
  gsap.fromTo(a, { yPercent: 0 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: a.closest('section'), start: 'top top', end: 'bottom top', scrub: 0.6 } });
}

/* ---------- Coût du tabac : estimation à partir de la dépense du jour ---------- */
const euros = (n) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(Math.round(n)).replace(/[  ]/g, ' ') + ' €';
const eurosJour = (n) => new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) + ' €';
function coutTabac() {
  const outil = $('[data-tabac]');
  if (!outil) return;
  const entree = outil.querySelector('input[type="range"]');
  const barre = outil.querySelector('[data-tabac-barre]');
  const champs = { jour: '[data-tabac-jour]', semaine: '[data-tabac-semaine]', mois: '[data-tabac-mois]', an: '[data-tabac-an]' };
  const ratio = () => (parseFloat(entree.value) - parseFloat(entree.min)) / (parseFloat(entree.max) - parseFloat(entree.min));
  const maj = () => {
    const j = parseFloat(entree.value);
    outil.querySelector(champs.jour).textContent = eurosJour(j);
    outil.querySelector(champs.semaine).textContent = euros(j * 7);
    outil.querySelector(champs.mois).textContent = euros(j * 30.4);
    outil.querySelector(champs.an).textContent = euros(j * 365);
    gsap.to(barre, { scaleX: Math.max(0.03, ratio()), duration: 0.35, ease: 'power2.out', overwrite: true });
  };
  entree.addEventListener('input', maj);
  gsap.fromTo(barre, { scaleX: 0.03 }, { scaleX: () => Math.max(0.03, ratio()), duration: 1.2, ease: 'power2.out', scrollTrigger: { trigger: outil.parentElement, start: 'top 70%', once: true } });
}

/* ---------- Filtres des accompagnements (gardés dans l'adresse : ?famille=peurs) ---------- */
function filtres() {
  const zone = $('[data-filtres]');
  if (!zone) return;
  const boutons = $$('[data-filtre]', zone);
  const blocsF = $$('[data-famille]');
  const compte = zone.querySelector('.filtres-compte');
  const modele = compte.dataset.compteModele;
  const appliquer = (id, pousser = true) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === id)));
    let n = 0;
    blocsF.forEach((b) => {
      const montre = id === 'tous' || b.dataset.famille === id;
      if (montre) n += b.querySelectorAll('.fiche').length;
      b.classList.toggle('cache', !montre);
      if (montre) { b.classList.add('estompe'); requestAnimationFrame(() => requestAnimationFrame(() => b.classList.remove('estompe'))); }
      if (montre) b.querySelectorAll('[data-anime]').forEach((x) => x.classList.add('vu'));
    });
    compte.textContent = modele.replace('{n}', n);
    if (pousser) {
      const u = new URL(location.href);
      if (id === 'tous') u.searchParams.delete('famille'); else u.searchParams.set('famille', id);
      history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    }
    if (ST) requestAnimationFrame(() => ST.refresh());
  };
  boutons.forEach((b) => b.addEventListener('click', () => {
    appliquer(b.dataset.filtre);
    const haut = zone.getBoundingClientRect().top;
    if (haut < 0) window.scrollTo({ top: window.scrollY + haut - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 0) - 12 });
  }));
  const initial = new URL(location.href).searchParams.get('famille');
  if (initial && boutons.some((b) => b.dataset.filtre === initial)) appliquer(initial, false);
}

/* ---------- Trouver mon accompagnement : profil, puis motif ; la fiche s'affiche et la famille est signalée dans la grille ---------- */
function orientation() {
  const zone = $('[data-orientation]');
  if (!zone) return;
  const profils = $$('[data-profil]', zone);
  const choix = $$('[data-theme]', zone);
  const fiches = $$('[data-resultat]', zone);
  const quoi = zone.querySelector('[data-quoi]');
  const cartes = $$('[data-famille-carte]');
  const montrer = (id) => {
    const cible = fiches.find((f) => f.dataset.resultat === id) || fiches.find((f) => f.dataset.resultat === 'vide');
    fiches.forEach((f) => { f.hidden = f !== cible; });
    gsap.fromTo(cible, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out', overwrite: true });
    const famille = cible.querySelector('.orientation-actions a[href*="accompagnements"]');
    const fid = famille ? new URL(famille.href).hash.slice(1) : '';
    cartes.forEach((k) => k.classList.toggle('choisie', k.dataset.familleCarte === fid));
    /* Sur une colonne (téléphone, tablette), la fiche est sous les pastilles : on la ramène à l'écran. */
    if (id !== 'vide' && window.matchMedia('(max-width: 860px)').matches) {
      requestAnimationFrame(() => {
        const r = cible.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.55 || r.top < 0) aller(cible.parentElement);
      });
    }
  };
  profils.forEach((b) => b.addEventListener('click', () => {
    profils.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    choix.forEach((x) => { x.hidden = x.dataset.pourProfil !== b.dataset.profil; x.setAttribute('aria-pressed', 'false'); });
    const direct = b.dataset.direct;
    quoi.hidden = !!direct;
    montrer(direct || 'vide');
  }));
  choix.forEach((b) => b.addEventListener('click', () => {
    choix.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    montrer(b.dataset.theme);
  }));
}

/* ---------- Demande de rendez-vous : module de la bibliothèque, motif prérempli par l'adresse (?motif=tabac) ---------- */
function formulaire() {
  const root = $('.fpe');
  if (!root) return;
  const motif = new URL(location.href).searchParams.get('motif');
  if (motif) {
    const choix = root.querySelector(`input[name="motif"][value="${CSS.escape(motif)}"]`);
    if (choix) choix.checked = true;
  }
  initFormulaire(root, { sujet: 'Demande de rendez-vous' }).catch((e) => console.error('[formulaire]', e));
  root.addEventListener('formulaire:envoye', () => { if (ST) requestAnimationFrame(() => ST.refresh()); });
}

demarrer({
  preparer() {
    if (!gsap || !ST) return;
    brume();
    respiration();
    troisTemps();
    carteCabinets();
    souffle();
    fils();
    ratures();
    amande();
    coutTabac();
    filtres();
    orientation();
    vraiFaux();
    formulaire();
  },
  jouer,
  etatFinal: etatFinalOuverture,
  arrivee,
});

/* Retour arrière : la carte du premier écran est déjà en place. */
quand('retour', () => etatFinalOuverture());
