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

Les liens entre interfaces sont écrits en dur pour l'environnement local : la landing renvoie vers Symfony (`127.0.0.1:8000`) et vers le dashboard (`127.0.0.1:5173`), Symfony et le dashboard renvoient vers la landing (`127.0.0.1:8080`). Ces adresses devront être adaptées selon l'environnement.

## 4. Installation du projet

```bash
git clone https://github.com/Mame66/novaria-signal-citizen.git
cd novaria-signal-citizen
```

L'API pédagogique n'est pas dans le dépôt : dézipper `PFR_Front_Kit_Equipe.zip` dans le dossier `api/` pour obtenir le projet Node.js.L'API pédagogique n'est pas dans le dépôt : dézipper `PFR_Front_Kit_Equipe.zip` **à côté** du dossier `novaria-signal-citizen`, pas dedans.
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

- `citoyen/.env` : contient l'URL de l'API pédagogique pour l'application Symfony.
- `dashboard/.env.example` : contient les variables d'environnement pour le dashboard React. Copier ce fichier en `.env.local` 

## 8**Test automatisé (Playwright)** : avec les 4 services lancés, depuis la racine du dépôt :

```bash
npm install
npx playwright install chromium   # une seule fois par poste
npx playwright test -c verification
```

Résultat attendu : `2 passed`.. Tests et recette


Les différents tests sont répertoriés dans `docs/recette.md`.

## 9. Points restant à réaliser

| Point | Travail à effectuer | Responsable |
|---|---|---|
| Recette incomplète | Terminer les tests dans `docs/recette.md` | Équipe |

## 10. Usage de l'IA

Nous avons utilisé Claude comme outil d'aide pour la rédaction de la documentation, la réalisation des maquettes et le code (landing page, dashboard React et application Symfony). Nous avons vérifié l'API avec curl, testé les interfaces dans le navigateur, puis retravaillé et adapté le code aux besoins du projet.