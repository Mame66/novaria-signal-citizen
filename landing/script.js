// Novaria Signal – landing page (JavaScript natif, sans framework)

document.documentElement.classList.add('js');

// ----- Menu mobile -----
const boutonMenu = document.querySelector('.menu-bouton');
const menu = document.getElementById('menu-principal');

function basculerMenu(ouvrir) {
  boutonMenu.setAttribute('aria-expanded', String(ouvrir));
  menu.dataset.ouvert = String(ouvrir);
}

if (boutonMenu && menu) {
  basculerMenu(false); // état initial : replié

  boutonMenu.addEventListener('click', () => {
    basculerMenu(boutonMenu.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (evenement) => {
    if (evenement.key === 'Escape' && boutonMenu.getAttribute('aria-expanded') === 'true') {
      basculerMenu(false);
      boutonMenu.focus();
    }
  });

  menu.addEventListener('click', (evenement) => {
    if (evenement.target.closest('a')) basculerMenu(false);
  });
}

/* ───────────── FAQ chargée depuis faq.json ───────────── */

boutonMenu.addEventListener('click', () => {
  basculerMenu(boutonMenu.getAttribute('aria-expanded') !== 'true');
});

// Crée une question avec textContent (jamais innerHTML : le JSON est une donnée, pas du code)
function creerQuestion({ question, answer }) {
  const details = document.createElement('details');
  const resume = document.createElement('summary');
  const reponse = document.createElement('p');
  resume.textContent = question;
  reponse.textContent = answer;
  details.append(resume, reponse);
  return details;
}

function afficherErreur() {
  zoneEtat.textContent = '';
  zoneErreur.hidden = false;
}

// ----- FAQ chargée depuis faq.json -----
const etat = document.getElementById('faq-etat');
const liste = document.getElementById('faq-liste');
const erreur = document.getElementById('faq-erreur');

async function chargerFaq() {
  if (chargementEnCours) return;
  chargementEnCours = true;
  zoneErreur.hidden = true;
  boutonReessayer.disabled = true;
  zoneEtat.textContent = 'Chargement des questions…';

  try {
    const reponse = await fetch('faq.json', {
      signal: AbortSignal.timeout(5000),
    });
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);

    const questions = await reponse.json();

    liste.replaceChildren(); // on enlève le contenu de secours
    for (const q of questions) {
      const details = document.createElement('details');
      const resume = document.createElement('summary');
      const texte = document.createElement('p');
      resume.textContent = q.question; // textContent, jamais innerHTML
      texte.textContent = q.answer;
      details.append(resume, texte);
      liste.append(details);
    }
    etat.textContent = '';
  } catch (e) {
    // Échec : le contenu de secours reste, on affiche le message et « Réessayer »
    etat.textContent = '';
    erreur.hidden = false;
  }
}

document.getElementById('faq-reessayer').addEventListener('click', chargerFaq);
chargerFaq();
