import { LIBELLES_STATUT, QUARTIERS } from '../domain/statuts.js';

export default function FiltresSignalements({ filtres, onChange }) {
  return (
    <div className="filtres">
      <label>
        Recherche
        <input
          type="search"
          value={filtres.q}
          placeholder="Titre ou référence"
          onChange={(e) => onChange({ ...filtres, q: e.target.value })}
        />
      </label>
      <label>
        Quartier
        <select
          value={filtres.quartier}
          onChange={(e) => onChange({ ...filtres, quartier: e.target.value })}
        >
          <option value="">Tous</option>
          {QUARTIERS.map((q) => (
            <option key={q} value={q}>{q}</option>
          ))}
        </select>
      </label>
      <label>
        Statut
        <select
          value={filtres.statut}
          onChange={(e) => onChange({ ...filtres, statut: e.target.value })}
        >
          <option value="">Tous</option>
          {Object.entries(LIBELLES_STATUT).map(([cle, libelle]) => (
            <option key={cle} value={cle}>{libelle}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
