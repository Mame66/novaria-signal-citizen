// Affiche chargement, erreur ou vide
export default function EtatRequete({ statut, erreur, relancer, estVide, messageVide, children }) {
  if (statut === 'chargement') {
    return <p className="etat" role="status">Chargement…</p>;
  }
  if (statut === 'erreur') {
    const peutReessayer = ![401, 403].includes(erreur.statut);
    return (
      <div className="etat etat--erreur" role="alert">
        <p>{erreur.message}</p>
        {peutReessayer && (
          <button type="button" onClick={relancer}>Réessayer</button>
        )}
      </div>
    );
  }
  if (estVide) {
    return <p className="etat" role="status">{messageVide}</p>;
  }
  return children;
}
