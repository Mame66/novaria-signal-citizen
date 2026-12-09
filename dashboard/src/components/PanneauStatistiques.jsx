import { LIBELLES_STATUT, formaterDate } from '../domain/statuts.js';

export default function PanneauStatistiques({ stats }) {
  return (
    <div className="stats">
      <p><strong>{stats.total}</strong> signalements</p>
      <ul>
        {Object.entries(stats.parStatut).map(([statut, nombre]) => (
          <li key={statut}>{LIBELLES_STATUT[statut]} : {nombre}</li>
        ))}
      </ul>
      <ul>
        {Object.entries(stats.parQuartier).map(([quartier, nombre]) => (
          <li key={quartier}>{quartier} : {nombre}</li>
        ))}
      </ul>
      {/* Les statistiques sont recalculées au plus toutes les 30 s : on affiche leur date */}
      <p className="petit">Calculées le {formaterDate(stats.calculeLe)}</p>
    </div>
  );
}
