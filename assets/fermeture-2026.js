/* ORYGIN — annonce temporaire, du 28/12/2026 au 03/01/2027 inclus.
   Les dates sont définies en heure locale de Guyane (UTC−03:00).
   Pas de stockage, de suivi, ni d'intervention sur les scripts communs. */
(function () {
  'use strict';
  var section = document.getElementById('fermeture-2026');
  if (!section) return;
  var debut = Date.parse('2026-12-28T00:00:00-03:00');
  var fin = Date.parse('2027-01-04T00:00:00-03:00');
  var timer = null;
  var dialog = section.querySelector('.fermeture-dialog');
  var bandeau = section.querySelector('.fermeture-bandeau');
  var affiche = section.querySelector('.fermeture-affiche img');
  var grandeAffiche = dialog.querySelector('img');

  function actualiser() {
    var now = Date.now();
    var actif = now >= debut && now < fin;
    if (timer !== null) clearTimeout(timer);
    timer = null;
    if (actif) {
      if (!affiche.getAttribute('src')) affiche.src = affiche.dataset.src;
      section.hidden = false;
    } else {
      if (dialog.open && typeof dialog.close === 'function') dialog.close();
      section.hidden = true;
    }
    // Actualise aussi une page qui reste ouverte à minuit.
    var prochaine = now < debut ? debut : (now < fin ? fin : null);
    if (prochaine !== null) {
      timer = setTimeout(actualiser, Math.min(prochaine - now + 20, 2147483647));
    }
  }

  section.querySelector('.fermeture-close').addEventListener('click', function () {
    bandeau.hidden = true;
  });
  section.querySelectorAll('[data-affiche]').forEach(function (bouton) {
    bouton.addEventListener('click', function () {
      if (section.hidden) return;
      if (typeof dialog.showModal === 'function') {
        if (!grandeAffiche.getAttribute('src')) grandeAffiche.src = grandeAffiche.dataset.src;
        if (!dialog.open) dialog.showModal();
      } else {
        window.location.assign(affiche.dataset.src);
      }
    });
  });
  document.addEventListener('visibilitychange', actualiser);
  window.addEventListener('pageshow', actualiser);
  actualiser();
})();
