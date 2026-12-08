/* ═══════════════════════════════════════════════════════════════
   SCOP ORYGIN — Script commun du site (assets/site.js, 7 déc. 2026)
   JavaScript natif, sans dépendance. Réutilisable sur toutes les pages.
   1. En-tête : ombre au défilement
   2. Menu mobile (burger) + sous-menu Formations (souris, clavier, tactile)
   3. Apparitions au défilement (IntersectionObserver)
   4. Compteurs animés (data-target)
   5. Pause des animations hors écran
   6. Onglets accessibles (parcours) : flèches, Début/Fin, lien direct #ancre
   Tout respecte prefers-reduced-motion. Sans JavaScript, tout reste lisible.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mobileMQ = window.matchMedia('(max-width: 1080px)');

  /* 1. En-tête */
  var header = document.querySelector('.site-header');
  if (header) {
    var tick = false;
    var majHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      tick = false;
    };
    window.addEventListener('scroll', function () {
      if (!tick) { tick = true; requestAnimationFrame(majHeader); }
    }, { passive: true });
    majHeader();
  }

  /* 2. Navigation */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('site-nav');
  var dd = document.getElementById('nav-dd');
  var ddToggle = document.getElementById('nav-dd-toggle');

  function fermerMenu() {
    if (!burger || !nav) return;
    burger.classList.remove('open');
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
  function fermerSousMenu() {
    if (!dd || !ddToggle) return;
    dd.classList.remove('is-open');
    ddToggle.setAttribute('aria-expanded', 'false');
  }

  if (burger && nav) {
    burger.addEventListener('click', function (e) {
      e.stopPropagation();
      var ouvert = nav.classList.toggle('open');
      burger.classList.toggle('open', ouvert);
      burger.setAttribute('aria-expanded', String(ouvert));
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { fermerMenu(); fermerSousMenu(); });
    });
    document.addEventListener('click', function (e) {
      if (mobileMQ.matches && nav.classList.contains('open') && !nav.contains(e.target) && e.target !== burger) fermerMenu();
    });
    mobileMQ.addEventListener && mobileMQ.addEventListener('change', function () { fermerMenu(); fermerSousMenu(); });
  }

  if (dd && ddToggle) {
    ddToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var ouvert = dd.classList.toggle('is-open');
      ddToggle.setAttribute('aria-expanded', String(ouvert));
    });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) fermerSousMenu(); });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (dd && dd.classList.contains('is-open')) { fermerSousMenu(); ddToggle.focus(); return; }
    if (nav && nav.classList.contains('open')) { fermerMenu(); burger.focus(); }
  });

  /* 3. Apparitions au défilement */
  var cibles = document.querySelectorAll('.rv, .fondu, .ln-group');
  if (reduit.matches || !('IntersectionObserver' in window)) {
    cibles.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    cibles.forEach(function (el) { io.observe(el); });
  }

  /* 4. Compteurs : la valeur réelle est écrite dans le HTML.
        Le script ne l'anime que si le mouvement est autorisé. */
  var compteurs = document.querySelectorAll('[data-target]');
  function animer(el) {
    var cible = parseInt(el.getAttribute('data-target'), 10);
    var suffixe = el.getAttribute('data-suffix') || '';
    var duree = 1600, t0 = null;
    function pas(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / duree, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(cible * e) + suffixe;
      if (p < 1) requestAnimationFrame(pas);
    }
    requestAnimationFrame(pas);
  }
  if (compteurs.length && !reduit.matches && 'IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animer(en.target); co.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    compteurs.forEach(function (el) {
      el.textContent = '0' + (el.getAttribute('data-suffix') || '');
      co.observe(el);
    });
  }

  /* 5. Pause des fonds animés quand la section n'est pas visible */
  if ('IntersectionObserver' in window) {
    var anim = document.querySelectorAll('[data-anime]');
    var po = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle('is-paused', !en.isIntersecting); });
    }, { threshold: 0 });
    anim.forEach(function (el) { po.observe(el); });
  }
  /* 6. Onglets. Structure attendue :
     <div class="onglets">
       <div class="onglets-liste" role="tablist" aria-label="…">
         <button class="onglet" role="tab" id="t-libre" aria-controls="libre">LIBRE</button> …
       </div>
       <section class="onglet-panneau" role="tabpanel" id="libre" aria-labelledby="t-libre"> … </section> …
     </div>
     Sans JavaScript, la liste est masquée et tous les panneaux s'affichent. */
  document.querySelectorAll('.onglets').forEach(function (bloc) {
    var tabs = Array.prototype.slice.call(bloc.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;
    function choisir(tab, focus) {
      tabs.forEach(function (t) {
        var actif = t === tab;
        t.setAttribute('aria-selected', String(actif));
        t.tabIndex = actif ? 0 : -1;
        var panneau = document.getElementById(t.getAttribute('aria-controls'));
        if (panneau) panneau.hidden = !actif;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        choisir(t, false);
        if (history.replaceState) history.replaceState(null, '', '#' + t.getAttribute('aria-controls'));
      });
      t.addEventListener('keydown', function (e) {
        var j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') j = 0;
        else if (e.key === 'End') j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); choisir(tabs[j], true); }
      });
    });
    bloc.classList.add('is-actif');
    var depart = tabs.filter(function (t) { return '#' + t.getAttribute('aria-controls') === location.hash; })[0];
    choisir(depart || tabs[0], false);
  });

  /* 7. Formulaire de contact (Formspree) : même fonctionnement que la version de Pixel */
  var form = document.getElementById('contact-form');
  if (form && window.fetch) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = document.getElementById('submit-btn');
      var ok = document.getElementById('form-success');
      var ko = document.getElementById('form-error');
      if (ok) ok.style.display = 'none';
      if (ko) ko.style.display = 'none';
      if (btn) { btn.disabled = true; btn.textContent = 'Envoi en cours...'; }
      fetch(form.getAttribute('action'), { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
        .then(function (r) {
          if (r.ok) { form.style.display = 'none'; if (ok) ok.style.display = 'block'; }
          else { throw new Error('envoi'); }
        })
        .catch(function () {
          if (ko) ko.style.display = 'block';
          if (btn) { btn.disabled = false; btn.textContent = 'Envoyer ma demande'; }
        });
    });
  }
})();
