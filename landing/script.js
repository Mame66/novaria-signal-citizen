// Le menu n'est replié que si le JavaScript fonctionne
document.documentElement.classList.add('js');

// ----- Menu mobile -----
const boutonMenu = document.querySelector('.menu-bouton');
const menu = document.getElementById('menu-principal');

function basculerMenu(ouvrir) {
  boutonMenu.setAttribute('aria-expanded', String(ouvrir));
  menu.dataset.ouvert = String(ouvrir);
}

basculerMenu(false);

boutonMenu.addEventListener('click', () => {
  basculerMenu(boutonMenu.getAttribute('aria-expanded') !== 'true');
});

// Échap ferme le menu et remet le focus sur le bouton
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    basculerMenu(false);
    boutonMenu.focus();
  }
});

// ----- FAQ chargée depuis faq.json -----
const etat = document.getElementById('faq-etat');
const liste = document.getElementById('faq-liste');
const erreur = document.getElementById('faq-erreur');

async function chargerFaq() {
  erreur.hidden = true;
  etat.textContent = 'Chargement…';

  try {
    const reponse = await fetch('faq.json', { signal: AbortSignal.timeout(5000) });
    if (!reponse.ok) throw new Error('HTTP ' + reponse.status);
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
