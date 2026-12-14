# Novaria Signal – Citizen (BC01)

**Équipe :** Mame et Lyam

**Projet fil rouge CDWFS3 :** création d'une landing page, d'une application citoyenne avec Symfony et d'un tableau de bord destiné aux agents avec React.

## 1. Contenu du dépôt

| Partie | Dossier | Mission | État au 09/12 |
|---|---|---|---|
| Landing page (HTML, CSS, JS) | `landing/` | CIT 02 | Terminée |
| Application citoyenne (Twig / Symfony UX) | `citoyen/` | CIT 03 | Formulaire de dépôt, « Mes signalements » et suivi branchés sur l'API |
| Dashboard React | `dashboard/` | CIT 04, CIT 05 | Liste, recherche, détail, actions et statistiques branchés sur l'API |
| Documentation (parcours, maquettes, contrat API, recette) | `docs/` | CIT 01, CIT 06 | Recette en cours |

## 2. Versions utilisées

| Outil | Version |
|---|---|
| Node.js | 22.13 minimum |
| npm | 10 |
| PHP | 8.3 minimum, avec les extensions curl, intl, mbstring, openssl et zip |
| Composer | 2 |
| Symfony | 7.4 |

## 3. Adresses des services

| Service | Adresse |
|---|---|
| Landing page | http://127.0.0.1:8080 |
| Application Symfony | http://127.0.0.1:8000 |
| Dashboard React | http://127.0.0.1:5173 |
| API pédagogique | http://127.0.0.1:3001/api |

Le bouton « Signaler un problème » de la landing page redirige vers `http://127.0.0.1:8000/signalements/nouveau`. Cette adresse correspond au serveur Symfony en local et devra être adaptée selon l'environnement.

## 4. Installation du projet

```bash
git clone https://github.com/Mame66/novaria-signal-citizen.git
cd novaria-signal-citizen
```

L'API pédagogique n'est pas dans le dépôt : dézipper `PFR_Front_Kit_Equipe.zip` (fourni par le formateur) à côté du dépôt.

**Application Symfony**

```bash
cd citoyen
composer install
cd ..
```

**Dashboard React**

```bash
cd dashboard
cp .env.example .env.local
npm install
cd ..
```

La landing page n'a rien à installer.

## 5. Lancement du projet

**1. API pédagogique** (depuis le dossier du kit)

```bash
cd PFR_Front_Kit_Equipe
node api-pedagogique/server.mjs
```

**2. Application Symfony**

```bash
cd citoyen
symfony serve --port=8000
```

Sans l'outil Symfony : `php -S 127.0.0.1:8000 -t public`.

**3. Dashboard React**

```bash
cd dashboard
npm run dev
```

**4. Landing page** (depuis la racine du dépôt)

```bash
npx serve landing -l 8080
```

**Jetons de test de l'API** (démonstration uniquement) : `demo-citoyen`, `demo-agent`, `demo-lecteur`, envoyés avec l'en-tête `Authorization: Bearer <jeton>`.

## 6. État de l'API

| Route | État |
|---|---|
| `GET /signalements` | Réel (dashboard) |
| `POST /signalements` | Réel (application Symfony) |
| `GET /signalements/{id}` | Réel (dashboard et application Symfony) |
| `PATCH /signalements/{id}` | Réel (dashboard) |
| `GET /stats` | Réel (dashboard) |

- Le dashboard appelle l'API par le proxy de Vite (`VITE_API_CIBLE` dans `dashboard/.env.local`).
- L'application Symfony appelle l'API côté serveur (`API_URL` dans `citoyen/.env`). 
- La landing page n'appelle pas l'API : elle charge seulement `landing/faq.json`.

## 7. Variables d'environnement

- `citoyen/.env` : adresse de l'API et jetons de démonstration (valeurs par défaut, aucun secret réel)
- `dashboard/.env.example` : à copier en `.env.local`


## 8. Tests et recette

Les différents tests sont répertoriés dans `docs/recette.md`.

## 9. Points restant à réaliser

| Point | Travail à effectuer | Responsable |
|---|---|---|
| Adresse Symfony définie directement dans la landing page | Prévoir une configuration adaptée aux différents environnements | Équipe |
| « Mes signalements » est lié au navigateur (session) | Pas de compte citoyen : changer de navigateur fait perdre la liste | Équipe |
| Recette incomplète | Terminer les tests dans `docs/recette.md` | Équipe |

## 10. Usage de l'IA

Nous avons utilisé Claude comme outil d'aide pour la rédaction de la documentation, la réalisation des maquettes et le code (landing page, dashboard React et application Symfony). Nous avons vérifié l'API avec curl, testé les interfaces dans le navigateur, puis retravaillé et adapté le code aux besoins du projet.