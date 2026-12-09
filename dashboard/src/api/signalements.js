
import { requeteApi } from './client.js';

export function versSignalement(api) {
  return {
    id: api.id,
    reference: api.reference,
    titre: api.title,
    categorie: api.category,
    quartier: api.district,
    statut: api.status,
    description: api.description ?? '',
    historique: (api.history ?? []).map((h) => ({ statut: h.status, le: new Date(h.at) })),
    creeLe: new Date(api.created_at),
    modifieLe: new Date(api.updated_at),
  };
}

export function versStatistiques(api) {
  return {
    total: api.total,
    parStatut: api.by_status,
    parQuartier: api.by_district,
    calculeLe: new Date(api.computed_at),
  };
}

export async function listerSignalements(filtres, { profil, signal }) {
  const parametres = new URLSearchParams();
  if (filtres.quartier) parametres.set('district', filtres.quartier);
  if (filtres.statut) parametres.set('status', filtres.statut);
  if (filtres.q) parametres.set('q', filtres.q);
  const requete = parametres.toString();
  const donnees = await requeteApi('/signalements' + (requete ? `?${requete}` : ''), { profil, signal });
  return donnees.data.map(versSignalement);
}

export async function lireSignalement(id, { profil, signal }) {
  return versSignalement(await requeteApi(`/signalements/${id}`, { profil, signal }));
}

export async function changerStatut(id, statut, { profil }) {
  const donnees = await requeteApi(`/signalements/${id}`, {
    profil,
    methode: 'PATCH',
    corps: { status: statut },
  });
  return versSignalement(donnees);
}

export async function lireStatistiques({ profil, signal }) {
  return versStatistiques(await requeteApi('/stats', { profil, signal }));
}
