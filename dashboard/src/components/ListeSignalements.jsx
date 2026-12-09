import { LIBELLES_STATUT, formaterDate } from '../domain/statuts.js';

export default function ListeSignalements({ signalements, idSelectionne, onSelection }) {
  return (
    <>
      <p role="status">{signalements.length} signalement(s)</p>
      <ul className="liste">
        {signalements.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              className={'carte' + (s.id === idSelectionne ? ' carte--active' : '')}
              aria-pressed={s.id === idSelectionne}
              onClick={() => onSelection(s.id)}
            >
              <span className="carte__ref">{s.reference} · {s.quartier}</span>
              <strong>{s.titre}</strong>
              <span>
                <span className={`statut statut--${s.statut}`}>{LIBELLES_STATUT[s.statut]}</span>
                {' '}{formaterDate(s.creeLe)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
