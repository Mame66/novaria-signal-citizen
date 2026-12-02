// Novaria Signal – landing page (JavaScript natif, sans framework)

// Amélioration progressive : le CSS ne replie le menu que si cette classe est présente.
// Sans JavaScript, la navigation reste visible et utilisable.
document.documentElement.classList.add('js');

/* ───────────── Menu mobile ───────────── */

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

  // Échap referme le menu et rend le focus au bouton
  document.addEventListener('keydown', (evenement) => {
    if (evenement.key === 'Escape' && boutonMenu.getAttribute('aria-expanded') === 'true') {
      basculerMenu(false);
      boutonMenu.focus();
    }
  });

  // Un clic sur un lien du menu le referme
  menu.addEventListener('click', (evenement) => {
    if (evenement.target.closest('a')) basculerMenu(false);
  });
}

/* ───────────── FAQ chargée depuis faq.json ───────────── */

const zoneEtat = document.querySelector('.faq__etat');
const zoneListe = document.getElementById('faq-liste');
const zoneErreur = document.querySelector('.faq__erreur');
const boutonReessayer = document.querySelector('.faq__reessayer');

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
  // Le contenu de secours du HTML reste affiché ; on ajoute un message et « Réessayer »
  zoneEtat.textContent = '';
  zoneErreur.hidden = false;
}

let chargementEnCours = false;

async function chargerFaq() {
  if (chargementEnCours) return; // évite deux requêtes si on clique plusieurs fois
  chargementEnCours = true;
  zoneErreur.hidden = true;
  boutonReessayer.disabled = true;
  zoneEtat.textContent = 'Chargement des questions…';

  try {
    const reponse = await fetch('faq.json', {
      signal: AbortSignal.timeout(5000), // au-delà de 5 s, on passe en erreur
    });
    // fetch ne rejette pas sur un 404 : c'est à nous de tester le statut
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);

    const questions = await reponse.json();
    if (!Array.isArray(questions)) throw new Error('Format inattendu');

    zoneListe.replaceChildren(...questions.map(creerQuestion));
    zoneEtat.textContent = questions.length ? '' : 'Aucune question pour le moment.';
  } catch (erreur) {
    afficherErreur();
  } finally {
    chargementEnCours = false;
    boutonReessayer.disabled = false;
  }
}

if (zoneEtat && zoneListe && zoneErreur && boutonReessayer) {
  boutonReessayer.addEventListener('click', chargerFaq);
  chargerFaq();
}
