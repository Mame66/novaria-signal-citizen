import { useEffect, useState } from 'react';

// Renvoie la valeur seulement quand elle n'a pas changé pendant `delai` ms (debounce)
export function useValeurDifferee(valeur, delai = 300) {
  const [valeurDifferee, setValeurDifferee] = useState(valeur);

  useEffect(() => {
    const minuteur = setTimeout(() => setValeurDifferee(valeur), delai);
    return () => clearTimeout(minuteur); // chaque frappe annule le minuteur précédent
  }, [valeur, delai]);

  return valeurDifferee;
}
