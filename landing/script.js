// Novaria Signal – landing page (JavaScript natif, sans framework)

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
  zoneEtat.textContent = '';
  zoneErreur.hidden = false;
}

let chargementEnCours = false;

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
