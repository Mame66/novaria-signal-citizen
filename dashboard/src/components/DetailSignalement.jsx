import { useState } from 'react';
import { changerStatut } from '../api/signalements.js';
import { ACTIONS, LIBELLES_STATUT, formaterDate } from '../domain/statuts.js';

export default function DetailSignalement({ signalement, profil, message, onMessage, onMisAJour }) {
  const [envoiEnCours, setEnvoiEnCours] = useState(false);

  async function appliquer(nouveauStatut) {
    if (envoiEnCours) return; //  second clic est ignoré
    setEnvoiEnCours(true);
    onMessage(null);
    try {
      await changerStatut(signalement.id, nouveauStatut, { profil });
      onMisAJour(); // relit liste, détail et statistiques
    } catch (e) {
      if (e.statut === 409) {
        const actuel = e.details?.current?.status;
        onMessage(`Un autre agent a déjà modifié ce signalement. Statut actuel : ${LIBELLES_STATUT[actuel] ?? 'inconnu'}.`);
        onMisAJour(); // l'état réel
      } else {
        onMessage(e.message);
      }
    } finally {
      setEnvoiEnCours(false);
    }
  }

  const actions = profil === 'agent' ? ACTIONS[signalement.statut] : [];

  return (
    <article className="detail">
      <p className="carte__ref">{signalement.reference} · {signalement.quartier} · {signalement.categorie}</p>
      <h2>{signalement.titre}</h2>
      <p>
        Statut : <span className={`statut statut--${signalement.statut}`}>{LIBELLES_STATUT[signalement.statut]}</span>
      </p>
      <p>{signalement.description}</p>

      <h3>Historique</h3>
      <ul>
        {signalement.historique.map((h, i) => (
          <li key={i}>{formaterDate(h.le)} – {LIBELLES_STATUT[h.statut]}</li>
        ))}
      </ul>

      {message && <p className="etat etat--erreur" role="alert">{message}</p>}

      {actions.length > 0 && (
        <div className="actions">
          {actions.map((a) => (
            <button key={a.statut} type="button" disabled={envoiEnCours} onClick={() => appliquer(a.statut)}>
              {envoiEnCours ? 'Enregistrement…' : a.libelle}
            </button>
          ))}
        </div>
      )}
    </article>
  );
}
