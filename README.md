# Novaria Signal – Citizen (BC01)

**Équipe :** Mame et Lyam

**Projet fil rouge CDWFS3 :** création d'une landing page, d'une application citoyenne avec Symfony et d'un tableau de bord destiné aux agents avec React.

## 1. Contenu du dépôt

| Partie | Dossier | Mission | État au 09/12 |
|---|---|---|---|
| Landing page (HTML, CSS, JS) | `landing/` | CIT 02 | Terminée |
| Application citoyenne (Twig / Symfony UX) | `citoyen/` | CIT 03 | À réaliser |
| Dashboard React | `dashboard/` | CIT 04, CIT 05 | Liste, détail, actions et statistiques branchés sur l'API |
| Documentation (parcours, maquettes, contrat API, recette) | `docs/` | CIT 01, CIT 06 | Recette en cours |

## 2. Versions utilisées

| Outil | Version |
|---|---|
| Node.js | 22.13 minimum |
| npm | 10 |
| PHP / Composer (pour Symfony) | 8.3 / 2 |

## 3. Adresses des services

| Service | Adresse |
|---|---|
| Landing page | http://127.0.0.1:8080 |
| Application Symfony | http://127.0.0.1:8000 (à développer) |
| Dashboard React | http://127.0.0.1:5173 |
| API pédagogique | http://127.0.0.1:3001/api |

```bash
cd dashboard
cp .env.example .env.local
npm install
npm run dev
```
**API pédagogique**

Depuis le dossier du kit :

```bash
cd PFR_Front_Kit_Equipe
node api-pedagogique/server.mjs
```

Jetons disponibles pour les tests :

- `demo-citoyen`
- `demo-agent`
- `demo-lecteur`

L'authentification se fait avec l'en-tête suivant :

`Authorization: Bearer <jeton>`

## 6. État de l'API

| Route | État |
|---|---|
| `GET /signalements` | Réel (dashboard) |
| `POST /signalements` | À développer |
| `GET /signalements/{id}` | Réel (dashboard) |
| `PATCH /signalements/{id}` | Réel (dashboard) |
| `GET /stats` | Réel (dashboard) |

## 7. Variables d'environnement
- `citoyen/.env.example`
- `dashboard/.env.example`
## 8. Tests et recette

Les différents tests sont répertoriés dans `docs/recette.md`.

## 9. Points restant à réaliser

| Point | Travail à effectuer | Responsable |
|---|---|---|
| Application Symfony non développée | Créer les vues Twig (CIT 03) | Mame66 |
| Dashboard : pas encore de recherche par mot-clé ni de temporisation | CIT 05 | Lyam-28 |
| Adresse Symfony définie directement dans la landing page | Prévoir une configuration adaptée aux différents environnements | Équipe |
| Recette incomplète | Terminer les tests dans `docs/recette.md` | Équipe |

## 10. Usage de l'IA

Nous avons utilisé Claude comme outil d'aide pour la rédaction de la documentation, la réalisation des maquettes et certaines parties du code JavaScript. Le code a ensuite été retravaillé et adapté aux besoins du projet.