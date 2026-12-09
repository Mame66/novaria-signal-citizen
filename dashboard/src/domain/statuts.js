
export const LIBELLES_STATUT = {
  submitted: 'Nouveau',
  in_progress: 'En cours',
  resolved: 'Résolu',
  rejected: 'Non retenu',
};

export const QUARTIERS = ['Centre', 'Nord', 'Sud'];

export const ACTIONS = {
  submitted: [
    { statut: 'in_progress', libelle: 'Prendre en charge' },
    { statut: 'rejected', libelle: 'Ne pas retenir' },
  ],
  in_progress: [{ statut: 'resolved', libelle: 'Marquer comme résolu' }],
  resolved: [],
  rejected: [],
};

export function formaterDate(date) {
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short' }).format(date);
}
