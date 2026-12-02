# Parcours, écrans et critères d'acceptation – Novaria Signal Citizen

> Chantier 1 (2 décembre, CIT 01). Chaque critère a un identifiant `CA-xx` : la fiche de recette (`docs/recette.md`) y renverra.

## 1. Publics et interfaces

| Public | Objectif principal | Appareil | Interface | Mission |
|---|---|---|---|---|
| Habitant | Signaler un problème et suivre sa résolution | Mobile | Landing → application citoyenne Symfony | CIT 02, CIT 03 |
| Agent municipal | Traiter les signalements de son secteur | Poste fixe | Dashboard React (jeton `demo-agent`) | CIT 04 |
| Élu | Consulter signalements et statistiques, sans modifier | Poste fixe / tablette | Dashboard React, profil lecteur (`demo-lecteur`) | CIT 04 |

## 2. Parcours citoyen (de la landing au suivi)

1. L'habitant scanne le QR code du flyer et arrive sur la **landing** (téléphone).
2. Il lit comment fonctionne le service et la FAQ.
3. Il clique « Signaler un problème » → **application citoyenne Symfony**, `/signalements/nouveau`.
4. Il remplit : titre, catégorie, quartier, description.
5. Il envoie → le serveur valide → redirection vers la **page de suivi** : référence SIG-xxx, statut « Déposé ».
6. Plus tard, dans « Mes signalements », il retrouve SIG-xxx avec le statut mis à jour par l'agent et l'historique.

La landing ne contient **aucun formulaire** : elle mène à l'application citoyenne.

## 3. Parcours agent

1. L'agent ouvre le **dashboard React**.
2. Il filtre la liste (quartier, statut) ou cherche par mot-clé.
3. Il ouvre le détail d'un signalement (description, historique).
4. Il clique « Prendre en charge » → le statut passe à « En cours » **après** la réponse du serveur.
5. Il marque ensuite le signalement « Résolu » (ou « Non retenu » s'il le refuse au départ).
6. Il consulte les statistiques, avec leur date de calcul.

L'élu suit les étapes 1, 2, 3 et 6, sans bouton d'action.

Statuts (contrat API) : `submitted` → `in_progress` ou `rejected` ; `in_progress` → `resolved`. Toute autre transition = 409.

## 4. Matrice des 4 états

| Écran | Chargement | Vide | Erreur | Succès |
|---|---|---|---|---|
| Liste agent | « Chargement des signalements… » | « Aucun signalement ne correspond aux filtres » + Réinitialiser | Panne : message + Réessayer. 401/403 : « Accès refusé », sans Réessayer | Liste + nombre de résultats |
| Détail agent | « Chargement… » | — | 404 : « Signalement introuvable » + retour liste. 409 : conflit expliqué + statut réel | Infos, historique, boutons selon le statut |
| Suivi citoyen / Mes signalements | « Chargement de vos signalements… » | « Aucun signalement » + lien « Signaler un problème » | Message + Réessayer | Référence, statut (libellé citoyen), historique daté |
| Statistiques | « Calcul… » | « Aucune donnée » | Message + Réessayer (sauf 401/403) | Chiffres + date de calcul |
| FAQ landing | Contenu de secours visible | Contenu de secours | Contenu de secours + message + Réessayer | FAQ chargée depuis le JSON |

## 5. Maquettes annotées mobile first

Fichiers (360 px) : `docs/maquettes/formulaire-depot`, `docs/maquettes/suivi`, `docs/maquettes/liste-agent`.

- Ordre de lecture = ordre de la touche Tab (lien d'évitement en premier).
- Focus toujours visible ; boutons d'au moins 44 px de haut.
- Erreurs : récapitulatif en haut du formulaire (reçoit le focus) + message sous chaque champ.
- Le statut est toujours écrit en texte, jamais indiqué par la couleur seule.
- À partir de 48 rem : formulaire centré plus étroit, suivi sur deux colonnes, liste agent en tableau avec filtres à gauche.

## 6. Critères d'acceptation

| ID | Mission | Étant donné | Quand | Alors |
|---|---|---|---|---|
| CA-01 | CIT 02 | je suis sur la landing au clavier | j'appuie sur Tab | le lien « Aller au contenu » apparaît en premier |
| CA-02 | CIT 02 | je suis sur la landing en 360 px | je clique « Signaler un problème » | j'arrive sur `/signalements/nouveau` |
| CA-03 | CIT 02 | le JSON de la FAQ est introuvable | la landing se charge | le contenu de secours reste visible avec un message et « Réessayer » |
| CA-04 | CIT 03 | j'ai rempli correctement le formulaire | j'envoie | j'arrive sur la page de suivi avec ma référence SIG-xxx et le statut « Déposé » |
| CA-05 | CIT 03 | je saisis un titre de 3 caractères | j'envoie | la page revient (422) avec l'erreur sous le titre et mes autres saisies conservées |
| CA-06 | CIT 04 | je suis agent et SIG-001 est « Nouveau » | je clique « Prendre en charge » | « En cours » s'affiche seulement après la réponse du serveur |
| CA-07 | CIT 04 | je suis en profil lecteur (élu) | j'ouvre un signalement | aucun bouton d'action n'est affiché |
| CA-08 | CIT 04 | je ne suis pas connecté | j'ouvre le dashboard | « Accès refusé » s'affiche, sans bouton Réessayer |
| CA-09 | CIT 05 | un collègue a déjà pris en charge le signalement | je clique « Prendre en charge » | un message explique le conflit (409) et le statut réel s'affiche |
| CA-10 | CIT 05 | l'API est en panne | je clique « Marquer comme résolu » | une erreur s'affiche et le statut ne change pas |

Cas d'échec : CA-03, CA-05, CA-07, CA-08, CA-09, CA-10.

## 7. Contrat d'interface

Voir `docs/contrat-api.yaml`. Relu par : <prénom de mon binôme>. Date : 02/12/2026.
