import { Controller } from '@hotwired/stimulus';

// Compteur de caractères + anti double envoi du formulaire de dépôt
export default class extends Controller {
    static targets = ['description', 'compteur', 'bouton'];

    connect() {
        this.compter();
        // Après une erreur (422), le focus va sur le récapitulatif pour annoncer les erreurs
        document.querySelector('.recapitulatif')?.focus();
    }

    compter() {
        const longueur = this.descriptionTarget.value.trim().length;
        this.compteurTarget.textContent = longueur < 20
            ? `${longueur} caractères – encore ${20 - longueur} au minimum`
            : `${longueur} / 1000 caractères`;
    }

    soumettre(evenement) {
        if (this.envoiEnCours) {
            evenement.preventDefault(); // second clic ignoré
            return;
        }
        this.envoiEnCours = true;
        this.boutonTarget.disabled = true;
        this.boutonTarget.textContent = 'Envoi en cours…';
    }
}
