// Novaria Signal – landing page (JavaScript natif, sans framework)

// Le menu n'est replié que si le JavaScript fonctionne
document.documentElement.classList.add('js');

// ----- Menu mobile -----
const boutonMenu = document.querySelector('.menu-bouton');
const menu = document.getElementById('menu-principal');

function basculerMenu(ouvrir) {
  boutonMenu.setAttribute('aria-expanded', String(ouvrir));
  menu.dataset.ouvert = String(ouvrir);
}

basculerMenu(false); // état initial : replié

boutonMenu.addEventListener('click', () => {
  basculerMenu(boutonMenu.getAttribute('aria-expanded') !== 'true');
});

// Échap ferme le menu et remet le focus sur le bouton
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && boutonMenu.getAttribute('aria-expanded') === 'true') {
    basculerMenu(false);
    boutonMenu.focus();
  }
});

// Un clic sur un lien du menu le referme
menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) basculerMenu(false);
});

// ----- FAQ chargée depuis faq.json -----
const etat = document.getElementById('faq-etat');
const liste = document.getElementById('faq-liste');
const erreur = document.getElementById('faq-erreur');
const boutonReessayer = document.getElementById('faq-reessayer');

// Crée une question avec textContent (jamais innerHTML : le JSON est une donnée, pas du code)
function creerQuestion(q) {
  const details = document.createElement('details');
  const resume = document.createElement('summary');
  const texte = document.createElement('p');
  resume.textContent = q.question;
  texte.textContent = q.answer;
  details.append(resume, texte);
  return details;
}

async function chargerFaq() {
  erreur.hidden = true;
  boutonReessayer.disabled = true; // évite plusieurs requêtes en même temps
  etat.textContent = 'Chargement des questions…';

  try {
    const reponse = await fetch('faq.json', { signal: AbortSignal.timeout(5000) });
    // fetch ne rejette pas sur un 404 : c'est à nous de tester le statut
    if (!reponse.ok) throw new Error('HTTP ' + reponse.status);

    const questions = await reponse.json();
    liste.replaceChildren(...questions.map(creerQuestion)); // remplace le contenu de secours
    etat.textContent = '';
  } catch (e) {
    // Échec : le contenu de secours reste, on affiche le message et « Réessayer »
    etat.textContent = '';
    erreur.hidden = false;
  } finally {
    boutonReessayer.disabled = false;
  }
}

boutonReessayer.addEventListener('click', chargerFaq);
chargerFaq();
