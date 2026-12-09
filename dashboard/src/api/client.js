
const JETONS = {
  agent: 'demo-agent',
  lecteur: 'demo-lecteur',
  aucun: null,
};

export class ErreurApi extends Error {
  constructor(message, statut, details = null) {
    super(message);
    this.statut = statut;
    this.details = details;
  }
}

function messagePourStatut(statut) {
  if (statut === 401) return "Vous n'êtes pas connecté ou votre session a expiré.";
  if (statut === 403) return 'Votre profil ne permet pas cette action.';
  if (statut === 404) return 'Ce signalement est introuvable.';
  if (statut === 409) return 'Ce signalement a été modifié entre-temps.';
  if (statut === 422) return 'Les données envoyées sont refusées.';
  return 'Le serveur rencontre un problème. Réessayez dans un instant.';
}

function parametresDeTest() {
  const page = new URLSearchParams(window.location.search);
  const test = new URLSearchParams();
  for (const cle of ['latence', 'panne']) {
    if (page.has(cle)) test.set(cle, page.get(cle));
  }
  return test.toString();
}

export async function requeteApi(chemin, { profil, methode = 'GET', corps, signal } = {}) {
  const entetes = { Accept: 'application/json' };
  if (JETONS[profil]) entetes.Authorization = `Bearer ${JETONS[profil]}`;
  if (corps !== undefined) entetes['Content-Type'] = 'application/json';

  const test = parametresDeTest();
  const url = `/api${chemin}` + (test ? (chemin.includes('?') ? '&' : '?') + test : '');

  let reponse;
  try {
    reponse = await fetch(url, {
      method: methode,
      headers: entetes,
      signal,
      body: corps === undefined ? undefined : JSON.stringify(corps),
    });
  } catch (erreur) {
    if (erreur.name === 'AbortError') throw erreur; // annulation volontaire
    throw new ErreurApi('Le serveur est injoignable.', 0);
  }

  const donnees = await reponse.json().catch(() => null);
  if (!reponse.ok) {
    throw new ErreurApi(messagePourStatut(reponse.status), reponse.status, donnees);
  }
  return donnees;
}
