# Fiche d'essais versionnée – Équipe Mame66 & Lyam-28

> Chaque essai renvoie à un critère du Chantier 1 (`docs/parcours.md`) et au **commit testé**.

**Version testée :** `<hash court>` sur la branche `fix/landing` · **Date :** 09/12/2026 · **Testeur :** <nom, pas l'auteur du code>
**Environnement :** Node 22, navigateurs <Chrome + Firefox/Edge>

## Statuts possibles

| Statut | Signification |
|---|---|
| **Réussi** | le résultat attendu est observé |
| **Échec** | le résultat observé diffère : une action corrective est obligatoire |
| **Simulé** | réussi, mais contre une donnée en dur : à rejouer en Réel |
| **Bloqué** | impossible à jouer (dépendance absente) : noter qui débloque |

## Essais – Landing (CIT 02)

| ID | Critère | Parcours / action | Résultat attendu | Résultat observé | Statut | Preuve | Action corrective |
|---|---|---|---|---|---|---|---|
| E-01 | CA-01 | Landing, 1er appui sur Tab | « Aller au contenu » apparaît en premier | Le lien apparaît en haut à gauche avec le contour orange | Réussi | capture | – |
| E-02 | CA-01 | Parcours complet au clavier (Tab, Entrée, Échap) | menu, liens, FAQ et bouton atteignables ; focus toujours visible | | | | |
| E-03 | – | Menu à 360 px : clic sur « Menu » puis Échap | le menu s'ouvre ; Échap le ferme et remet le focus sur le bouton | Ouvre et ferme correctement, focus revenu sur le bouton | Réussi | capture | – |
| E-04 | – | Affichage à 360, 768 et 1280 px | pas de défilement horizontal ; menu replié sur mobile, visible sur ordinateur | Aucun défilement horizontal ; menu correct aux 3 tailles | Réussi | 3 captures | – |
| E-05 | – | Même page dans un 2ᵉ navigateur | comportement identique | | | | |
| E-06 | CA-03 | FAQ normale | les 6 questions de `faq.json` s'affichent ; une seule requête dans l'onglet Réseau | 6 questions affichées | Réussi | onglet Réseau | – |
| E-07 | CA-03 | FAQ en panne (requête bloquée ou fichier renommé) | la question de secours (112) reste, message d'erreur + « Réessayer » | Message et bouton affichés, question 112 conservée | Réussi | capture | – |
| E-08 | – | Validateur W3C (validator.w3.org) | aucune erreur | | | lien du rapport | |
| E-09 | CA-02 | Bouton « Signaler un problème » | le lien pointe vers `127.0.0.1:8000/signalements/nouveau` | | | | |

## Test croisé de reprise via le README

| Équipe testeuse | Commit cloné | Temps pour tout lancer | Questions posées (= manques du README) | Corrigé dans le commit |
|---|---|---|---|---|
| <nom de l'équipe> | `<hash>` | <…> min | <…> | `<hash>` |

## Bilan

- Réussis : 5 · Simulés : 0 · Échecs : 0 · Bloqués : 0 · À jouer : 4 (E-02, E-05, E-08, E-09)
