import { Controller } from '@hotwired/stimulus';

// Recharge le <turbo-frame> du statut à intervalle régulier
export default class extends Controller {
    static targets = ['cadre'];
    static values = { intervalle: Number };

    connect() {
        this.minuterie = setInterval(() => this.cadreTarget.reload(), this.intervalleValue);
    }

    disconnect() {
        clearInterval(this.minuterie); // sinon les minuteries s'accumulent à chaque visite Turbo
    }
}
