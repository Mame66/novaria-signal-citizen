# Novaria Signal – Citizen (BC01)

**Équipe :** Mame66, Lyam-28

**Projet fil rouge CDWFS3 :** création d'une landing page, d'une application citoyenne avec Symfony et d'un tableau de bord destiné aux agents avec React.

## 1. Contenu du dépôt

| Partie | Dossier | Mission | État au 09/12 |
|---|---|---|---|
| Landing page (HTML, CSS, JS) | `landing/` | CIT 02 | Terminée |
| Application citoyenne (Twig / Symfony UX) | `citoyen/` | CIT 03 | À réaliser |
| Dashboard React | `dashboard/` | CIT 04, CIT 05 | À réaliser |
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
| Dashboard React | http://127.0.0.1:5173 (à développer) |
| API pédagogique | http://127.0.0.1:3001/api |

Le bouton « Signaler un problème » de la landing page redirige vers :

`http://127.0.0.1:8000/signalements/nouveau`

Cette adresse correspond au serveur Symfony en local. Elle devra être adaptée selon l'environnement utilisé.

## 4. Installation du projet

Cloner le dépôt et accéder au dossier :

```bash
git clone https://github.com/Mame66/novaria-signal-citizen.git
cd novaria-signal-citizen
```

## 5. Lancement du projet

**Landing page**

Depuis la racine du dépôt, exécuter :

```bash
npx serve landing -l 8080
```

Puis ouvrir l'adresse suivante dans le navigateur :

http://127.0.0.1:8080

Il est nécessaire de passer par un serveur local plutôt que d'ouvrir directement le fichier `index.html`, car la FAQ ne fonctionne pas correctement en accès direct (`file://`).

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
| `GET /signalements` | À développer |
| `POST /signalements` | À développer |
| `GET /signalements/{id}` | À développer |
| `PATCH /signalements/{id}` | À développer |
| `GET /stats` | À développer |

Pour le moment, les interfaces ne communiquent pas encore avec l'API. La landing page utilise uniquement le fichier `landing/faq.json` pour afficher sa FAQ.

## 7. Variables d'environnement

Les exemples de configuration sont disponibles dans :

- `citoyen/.env.example`
- `dashboard/.env.example`

Aucune information confidentielle n'est enregistrée dans le dépôt. Le fichier `.env.local` est ignoré par Git.

## 8. Tests et recette

Les différents tests sont répertoriés dans `docs/recette.md`.

Pour vérifier le comportement de la FAQ lorsque le fichier de données est inaccessible, il est possible de renommer temporairement `landing/faq.json` ou de bloquer la requête depuis l'onglet Réseau des outils de développement du navigateur.

## 9. Points restant à réaliser

| Point | Travail à effectuer | Responsable |
|---|---|---|
| Application Symfony non développée | Créer les vues Twig (CIT 03) | Mame66 |
| Dashboard non développé | Mettre en place le squelette React (CIT 04) | Lyam-28 |
| Adresse Symfony définie directement dans la landing page | Prévoir une configuration adaptée aux différents environnements | Équipe |
| Recette incomplète | Terminer les tests dans `docs/recette.md` | Équipe |

## 10. Usage de l'IA

Nous avons utilisé Claude comme outil d'aide pour la rédaction de la documentation, la réalisation des maquettes et certaines parties du code JavaScript. Le code a ensuite été retravaillé et adapté aux besoins du projet.