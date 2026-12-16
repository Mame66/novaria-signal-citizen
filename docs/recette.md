# Fiche d'essais versionnée – Équipe Mame66 & Lyam-28



**Date :** 16/12/2026 · **Testeur :*Mame Lyam* <Mame ou Lyam>

## Statuts possibles

| Statut | Signification |
|---|---|
| **Réussi** | le résultat attendu est observé |
| **Échec** | le résultat observé diffère : une action corrective est obligatoire |
| **Simulé** | réussi, mais contre une donnée en dur : à rejouer en Réel |
| **Bloqué** | impossible à jouer (dépendance absente) : noter qui débloque |

## Essais – Landing (CIT 02)

| ID | Critère | Parcours / action | Résultat attendu | Résultat observé                                         | Statut | resultat | Action corrective |
|---|---|---|---|----------------------------------------------------------|--------|----------|------------|
| E-01 | CA-01 | Landing, 1er appui sur Tab | « Aller au contenu » apparaît en premier | Le lien apparaît en haut à gauche avec le contour orange | Réussi |          | –          |
| E-02 | CA-01 | Parcours complet au clavier (Tab, Entrée, Échap) | menu, liens, FAQ et bouton atteignables ; focus toujours visible |                                                          |        |          |            |
| E-03 | – | Menu à 360 px : clic sur « Menu » puis Échap | le menu s'ouvre ; Échap le ferme et remet le focus sur le bouton | Ouvre et ferme correctement, focus revenu sur le bouton  | Réussi | –        |
| E-04 | – | Affichage à 360, 768 et 1280 px | pas de défilement horizontal ; menu replié sur mobile, visible sur ordinateur | Aucun défilement horizontal ; menu correct aux 3 tailles | Réussi |          | –          |
| E-05 | – | Même page dans un 2ᵉ navigateur | comportement identique |                                                          |        |          |            |
| E-06 | CA-03 | FAQ normale | les 6 questions de `faq.json` s'affichent ; une seule requête dans l'onglet Réseau | 6 questions affichées                                    | Réussi |          | –          |
| E-07 | CA-03 | FAQ en panne (requête bloquée ou fichier renommé) | la question de secours (112) reste, message d'erreur + « Réessayer » | Message et bouton affichés, question 112 conservée       | Réussi |          | –          |
| E-08 | – | Validateur W3C (validator.w3.org) | aucune erreur |                                                          |        |          |            |
| E-09 | CA-02 | Bouton « Signaler un problème » | le lien pointe vers `127.0.0.1:8000/signalements/nouveau` | --                                                       | Réussi | Capture  |            |
## Essais – Application citoyenne Symfony (CIT 03)

| ID | Critère | Parcours / action | Résultat attendu | Résultat observé | Statut  | Preuve | Action corrective |
|---|---|---|---|---|---------|---|---|
| E-10 | CA-04 | Formulaire rempli correctement, envoi | redirection 303 vers le suivi : référence SIG-xxx et statut « Déposé » | SIG-011 créé, visible dans « Mes signalements » avec le statut « Déposé » | Réussi  | capture | – |
| E-11 | CA-05 | Titre de 3 caractères, envoi (onglet Réseau ouvert) | réponse 422, erreur sous le titre, autres saisies conservées, focus sur le récapitulatif | |         | onglet Réseau | |
| E-12 | – | Inspecteur sur le champ en erreur | `aria-invalid="true"` et `aria-describedby` vers l'aide et l'erreur |aria-invalid="true" et aria-describedby="…_help …_erreur" | Reussit | capture inspecteur | |
| E-13 | – | F5 sur la page de suivi après un envoi | aucun nouveau signalement créé |Mes signalements » contient toujours un seul nouveau signalement | Capture | onglet Réseau | |
| E-14 | – | Réseau « 3G lente », double clic sur « Envoyer » | une seule requête POST | une seule ligne POST| Reussi  | onglet Réseau | |
| E-15 | – | Envoi invalide (422) puis valide | le champ caché `idempotence` garde la même valeur ; un seul signalement créé |une seule ligne POST | Reussi  | inspecteur | |
| E-16 | – | Titre `<img src=x onerror=alert(1)>` | texte affiché tel quel dans le suivi, aucune popup |le texte s'affiche tel quel dans le suivi, sans popup | Reussi  | capture | |
| E-17 | – | « Mes signalements » dans un nouveau navigateur | message « Vous n'avez encore fait aucun signalement » + lien |aucun signalement |         | capture | |

## Essais – Dashboard React (CIT 04 et CIT 05)

| ID | Critère | Parcours / action | Résultat attendu | Résultat observé | Statut | Preuve | Action corrective |
|---|---|---|---|---|---|--|---|
| E-18 | – | Filtres quartier « Centre » + statut « Nouveau » | seuls les signalements correspondants s'affichent | 3 signalements affichés, tous « Centre » et « Nouveau » | Réussi | | |
| E-19 | – | Taper « lampadaire » dans la recherche | une seule requête dans l'onglet Réseau, après la pause de frappe | 1 seule requête `?q=lampadaire` pour 10 lettres tapées ; 2 résultats | Réussi | | |
| E-20 | CA-06 | Profil Agent, « Prendre en charge » | statut « En cours » affiché seulement après la réponse du serveur | Bouton « Enregistrement… » pendant l'envoi, puis statut « En cours » ; la liste filtrée « Nouveau » est relue | Réussi | | |
| E-21 | – | Double clic sur « Prendre en charge » | une seule requête PATCH | 1 seule requête PATCH envoyée | Réussi | | |
| E-22 | CA-07 | Profil Élu, ouvrir un signalement | aucun bouton d'action | Détail affiché, 0 bouton d'action | Réussi | | |
| E-23 | CA-08 | Profil Non connecté | « Vous n'êtes pas connecté… », sans bouton Réessayer | Message « Vous n'êtes pas connecté ou votre session a expiré. », aucun bouton Réessayer | Réussi | | |
| E-24 | CA-09 | Deux onglets, même signalement, « Prendre en charge » dans les deux | le second affiche le message de conflit (409) et le statut réel | 2ᵉ onglet : « Un autre agent a déjà modifié ce signalement. Statut actuel : En cours. » | Réussi | | |
| E-25 | CA-10 | Dashboard avec `?panne=1` | message de panne + Réessayer, aucun faux succès | Message d'erreur serveur et bouton « Réessayer » sur la liste et les statistiques | Réussi | | |
| E-26 | CA-12 | Panneau Statistiques | la date de calcul est affichée | « Calculées le 09/12/2026 … » affiché sous les chiffres | Réussi | | |

## Essai de bout en bout

| ID | Parcours / action | Résultat attendu | Résultat observé | Statut | Preuve | Action corrective |
|---|---|---|---|---|--|---|
| E-SIG | Landing → dépôt dans Symfony (envoi invalide puis valide) → « Prendre en charge » dans le dashboard → page de suivi citoyenne | la même référence dans les trois interfaces ; le statut passe à « En cours de traitement » sur le suivi sans recharger la page (sous 10 s) | | |  | |

## Test croisé de reprise via le README

| Équipe testeuse | Commit cloné | Temps pour tout lancer | Questions posées (= manques du README) | Corrigé dans le commit |
|-----------------|--|--|--|--|
| <Mame ou Lyam>  |  |  |  |  |

## Bilan

- Réussis : 5 · Simulés : 0 · Échecs : 0 · Bloqués : 0 · À jouer : 4 (E-02, E-05, E-08, E-09)
