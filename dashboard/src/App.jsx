import { useState } from 'react';
import { listerSignalements, lireSignalement, lireStatistiques } from './api/signalements.js';
import { useRequete } from './hooks/useRequete.js';
import { useValeurDifferee } from './hooks/useValeurDifferee.js';
import EtatRequete from './components/EtatRequete.jsx';
import FiltresSignalements from './components/FiltresSignalements.jsx';
import ListeSignalements from './components/ListeSignalements.jsx';
import DetailSignalement from './components/DetailSignalement.jsx';
import PanneauStatistiques from './components/PanneauStatistiques.jsx';

export default function App() {
  const [profil, setProfil] = useState('agent');
  const [filtres, setFiltres] = useState({ quartier: '', statut: '', q: '' });
  const [idSelectionne, setIdSelectionne] = useState(null);
  const [messageDetail, setMessageDetail] = useState(null);

  function selectionner(id) {
    setIdSelectionne(id);
    setMessageDetail(null);
  }

  const recherche = useValeurDifferee(filtres.q, 300);

  const liste = useRequete(
    (signal) => listerSignalements({ ...filtres, q: recherche }, { profil, signal }),
    [filtres.quartier, filtres.statut, recherche, profil]
  );
  const detail = useRequete(
    (signal) => (idSelectionne ? lireSignalement(idSelectionne, { profil, signal }) : Promise.resolve(null)),
    [idSelectionne, profil]
  );
  const stats = useRequete((signal) => lireStatistiques({ profil, signal }), [profil]);

  function toutRelire() {
    liste.relancer();
    detail.relancer();
    stats.relancer();
  }

  return (
    <>
      <header className="entete">
        <h1><a href="http://127.0.0.1:8080/">Novaria Signal</a> – Dashboard</h1>
        <label>
          Profil
          <select value={profil} onChange={(e) => setProfil(e.target.value)}>
            <option value="agent">Agent</option>
            <option value="lecteur">Élu (lecture)</option>
            <option value="aucun">Non connecté</option>
          </select>
        </label>
      </header>

      <main className="grille">
        <section aria-labelledby="titre-liste">
          <h2 id="titre-liste">Signalements</h2>
          <FiltresSignalements filtres={filtres} onChange={setFiltres} />
          <EtatRequete
            {...liste}
            estVide={liste.donnees?.length === 0}
            messageVide="Aucun signalement ne correspond à ces filtres."
          >
            <ListeSignalements
              signalements={liste.donnees ?? []}
              idSelectionne={idSelectionne}
              onSelection={selectionner}
            />
          </EtatRequete>
        </section>

        <section aria-labelledby="titre-detail">
          <h2 id="titre-detail">Détail</h2>
          {idSelectionne === null ? (
            <p className="etat">Sélectionnez un signalement dans la liste.</p>
          ) : (
            <EtatRequete {...detail}>
              {detail.donnees && (
                <DetailSignalement
                  signalement={detail.donnees}
                  profil={profil}
                  message={messageDetail}
                  onMessage={setMessageDetail}
                  onMisAJour={toutRelire}
                />
              )}
            </EtatRequete>
          )}
        </section>

        <section aria-labelledby="titre-stats">
          <h2 id="titre-stats">Statistiques</h2>
          <EtatRequete {...stats}>
            {stats.donnees && <PanneauStatistiques stats={stats.donnees} />}
          </EtatRequete>
        </section>
      </main>

      <footer className="pied">
        Données : {import.meta.env.VITE_API_MODE ?? 'Réel'} (API pédagogique)
      </footer>
    </>
  );
}
