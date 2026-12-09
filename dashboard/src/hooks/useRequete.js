import { useCallback, useEffect, useState } from 'react';

export function useRequete(charger, dependances) {
  const [etat, setEtat] = useState({ statut: 'chargement', donnees: null, erreur: null });
  const [essai, setEssai] = useState(0);

  useEffect(() => {
    const controleur = new AbortController();
    setEtat((precedent) => ({ ...precedent, statut: 'chargement' }));
    charger(controleur.signal)
      .then((donnees) => setEtat({ statut: 'succes', donnees, erreur: null }))
      .catch((erreur) => {
        if (erreur.name === 'AbortError') return; // réponse devenue inutile
        setEtat({ statut: 'erreur', donnees: null, erreur });
      });
    return () => controleur.abort();
  }, [...dependances, essai]);

  const relancer = useCallback(() => setEssai((n) => n + 1), []);
  return { ...etat, relancer };
}
