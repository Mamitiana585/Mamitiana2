/* ════════════════════════════════════════════════════════
   SCRIPT.JS — Portfolio Jeannie Mamitiana
   Contient toutes les fonctionnalités JavaScript du site
   ════════════════════════════════════════════════════════

   TABLE DES MATIÈRES :
   1. Variables principales
   2. Dark / Light Mode
   3. Menu burger mobile
   4. Barre de navigation sticky
   5. Scroll animé (révélation des sections)
   6. Validation du formulaire de contact
   7. Pop-up / Notifications toast
   8. Bouton copier l'email
   9. Bouton retour en haut de page
   10. Bouton télécharger le CV
*/


/* ════════════════════════════════════════════════════════
   1. VARIABLES PRINCIPALES
   On sélectionne ici les éléments HTML dont on a besoin
   ════════════════════════════════════════════════════════ */

const html          = document.documentElement;         // La balise <html> entière
const themeToggle   = document.getElementById('themeToggle');       // Bouton dark/light
const themeIcon     = themeToggle.querySelector('.theme-toggle__icon'); // Icône lune/soleil
const burger        = document.getElementById('burger');             // Bouton menu mobile
const navLinks      = document.getElementById('navLinks');           // Liens de navigation
const nav           = document.getElementById('nav');                // Barre de navigation
const contactForm   = document.getElementById('contactForm');        // Formulaire de contact


/* ════════════════════════════════════════════════════════
   2. DARK / LIGHT MODE
   Condition : si le thème sauvegardé est "dark" → mode sombre
   Sinon → mode clair (light)
   ════════════════════════════════════════════════════════ */

// On récupère le thème sauvegardé, ou "light" par défaut
const savedTheme = localStorage.getItem('theme') || 'light';

// On applique le thème au chargement de la page
html.setAttribute('data-theme', savedTheme);

// Condition : si le thème est sombre → afficher ☀️, sinon 🌙
if (savedTheme === 'dark') {
  themeIcon.textContent = '☀️';
} else {
  themeIcon.textContent = '🌙';
}

// Quand l'utilisateur clique sur le bouton dark/light
themeToggle.addEventListener('click', function() {
  const currentTheme = html.getAttribute('data-theme'); // Thème actuel

  // Condition : si le thème actuel est "dark" → passer à "light"
  if (currentTheme === 'dark') {
    html.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');   // Mémoriser le choix
    themeIcon.textContent = '🌙';
    showToast('Mode clair activé ☀️', 'success');
  } else {
    // Sinon → passer à "dark"
    html.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');    // Mémoriser le choix
    themeIcon.textContent = '☀️';
    showToast('Mode sombre activé 🌙', 'info');
  }
});


/* ════════════════════════════════════════════════════════
   3. MENU BURGER MOBILE
   Ouvrir/fermer le menu sur mobile
   ════════════════════════════════════════════════════════ */

burger.addEventListener('click', function() {
  navLinks.classList.toggle('open');   // Ajoute ou retire la classe "open"
  burger.classList.toggle('active');   // Anime les 3 barres en croix
});

// Fermer le menu quand on clique sur un lien
navLinks.querySelectorAll('a').forEach(function(lien) {
  lien.addEventListener('click', function() {
    navLinks.classList.remove('open');
    burger.classList.remove('active');
  });
});


/* ════════════════════════════════════════════════════════
   4. BARRE DE NAVIGATION STICKY
   La barre devient opaque quand on scrolle vers le bas
   ════════════════════════════════════════════════════════ */

window.addEventListener('scroll', function() {
  const scrollPosition = window.scrollY; // Position actuelle du scroll

  // Condition : si on a scrollé plus de 60px → ajouter la classe "scrolled"
  if (scrollPosition > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }

  // Afficher ou cacher le bouton retour en haut
  const btnTop = document.getElementById('btnTop');
  if (btnTop) {
    if (scrollPosition > 400) {
      btnTop.classList.add('visible');
    } else {
      btnTop.classList.remove('visible');
    }
  }
});


/* ════════════════════════════════════════════════════════
   5. SCROLL ANIMÉ — RÉVÉLATION DES SECTIONS
   Les éléments apparaissent en douceur quand on scrolle
   ════════════════════════════════════════════════════════ */

// On crée un "observateur" qui surveille les éléments
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    // Condition : si l'élément est visible à l'écran → l'afficher
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 }); // 12% de l'élément doit être visible

// On surveille tous les éléments avec la classe "reveal"
document.querySelectorAll('.reveal').forEach(function(el) {
  observer.observe(el);
});


/* ════════════════════════════════════════════════════════
   6. VALIDATION DU FORMULAIRE DE CONTACT
   Vérifie que tous les champs sont bien remplis
   ════════════════════════════════════════════════════════ */

contactForm.addEventListener('submit', function(event) {
  event.preventDefault(); // Empêcher l'envoi classique du formulaire

  // Variables pour récupérer les valeurs des champs
  const nom     = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Expression régulière pour vérifier le format de l'email
  const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Condition 1 : vérifier que le nom n'est pas vide
  if (nom === '') {
    showToast('⚠️ Veuillez entrer votre nom complet.', 'error');
    document.getElementById('name').focus();
    return; // Arrêter ici si erreur
  }

  // Condition 2 : vérifier que l'email n'est pas vide
  if (email === '') {
    showToast('⚠️ Veuillez entrer votre adresse email.', 'error');
    document.getElementById('email').focus();
    return;
  }

  // Condition 3 : vérifier que le format de l'email est correct
  if (!emailValide.test(email)) {
    showToast('⚠️ Le format de l\'email est invalide. Ex: nom@gmail.com', 'error');
    document.getElementById('email').focus();
    return;
  }

  // Condition 4 : vérifier que le message n'est pas vide
  if (message === '') {
    showToast('⚠️ Veuillez écrire un message avant d\'envoyer.', 'error');
    document.getElementById('message').focus();
    return;
  }

  // Si toutes les conditions sont passées → succès !
  showToast('✅ Message envoyé ! Je vous répondrai sous 48h. Merci !', 'success');
  contactForm.reset(); // Vider le formulaire
});


/* ════════════════════════════════════════════════════════
   7. FONCTION POP-UP / NOTIFICATIONS TOAST
   Affiche un message temporaire en bas de l'écran
   Types possibles : 'success' (vert), 'error' (rouge), 'info' (bleu)
   ════════════════════════════════════════════════════════ */

function showToast(message, type) {
  // Créer un nouvel élément div pour la notification
  const toast = document.createElement('div');
  toast.className = 'toast toast--' + type;
  toast.textContent = message;

  // Ajouter la notification à la page
  document.body.appendChild(toast);

  // La rendre visible après 10ms (pour que l'animation fonctionne)
  setTimeout(function() {
    toast.classList.add('toast--visible');
  }, 10);

  // La faire disparaître après 3 secondes
  setTimeout(function() {
    toast.classList.remove('toast--visible');
    // La supprimer complètement après la transition
    setTimeout(function() {
      toast.remove();
    }, 400);
  }, 3500);
}


/* ════════════════════════════════════════════════════════
   8. BOUTON COPIER L'EMAIL
   Copie l'email dans le presse-papiers au clic
   ════════════════════════════════════════════════════════ */

const emailAddress = 'lofomamitiana@gmail.com'; // Variable avec l'email

// On sélectionne tous les boutons "copier email" de la page
document.querySelectorAll('.btn-copy-email').forEach(function(btn) {
  btn.addEventListener('click', function() {
    // Utiliser l'API du navigateur pour copier
    navigator.clipboard.writeText(emailAddress).then(function() {
      showToast('📋 Email copié : ' + emailAddress, 'success');
    }).catch(function() {
      showToast('❌ Impossible de copier. Copiez manuellement : ' + emailAddress, 'error');
    });
  });
});


/* ════════════════════════════════════════════════════════
   9. BOUTON RETOUR EN HAUT DE PAGE
   Crée et gère le bouton qui remonte en haut
   ════════════════════════════════════════════════════════ */

// Créer le bouton dynamiquement
const btnTop = document.createElement('button');
btnTop.id = 'btnTop';
btnTop.innerHTML = '⬆';
btnTop.setAttribute('aria-label', 'Retour en haut');
document.body.appendChild(btnTop);

// Quand on clique → remonter en haut en douceur
btnTop.addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth' // Animation douce
  });
});


/* ════════════════════════════════════════════════════════
   10. BOUTON TÉLÉCHARGER LE CV
   Déclenche le téléchargement du CV PDF
   ════════════════════════════════════════════════════════ */

document.querySelectorAll('.btn-download-cv').forEach(function(btn) {
  btn.addEventListener('click', function() {
    showToast('📄 Téléchargement du CV en cours...', 'info');

    // Créer un lien temporaire pour le téléchargement
    const lien = document.createElement('a');
    lien.href = 'CV_Mamitiana.pdf';       // Nom du fichier PDF à placer dans le dossier
    lien.download = 'CV_Jeannie_Mamitiana_Solofomandimbiharisoa.pdf';
    lien.click();   // Simuler le clic pour lancer le téléchargement
  });
});

