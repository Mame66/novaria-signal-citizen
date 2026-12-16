import { test, expect } from '@playwright/test';

const LANDING = process.env.LANDING_URL ?? 'http://127.0.0.1:8080';
const DASHBOARD = process.env.DASHBOARD_URL ?? 'http://127.0.0.1:5173';

test('un signalement déposé côté citoyen est traité par un agent', async ({ page, context }) => {
  // a) Landing → formulaire Symfony
  await page.goto(LANDING);
  await page.getByRole('link', { name: 'Signaler un problème' }).first().click();

  // b) Envoi vide : le serveur répond 422 et marque le titre en erreur
  await page.getByRole('button', { name: /envoyer/i }).click();
  await expect(page.getByLabel(/titre/i)).toHaveAttribute('aria-invalid', 'true');

  // b) Envoi valide : les 4 champs obligatoires de notre formulaire
  const titre = `Essai auto ${Date.now()}`;
  await page.getByLabel(/titre/i).fill(titre);
  await page.getByLabel(/catégorie/i).selectOption('eclairage');
  await page.getByLabel(/quartier/i).selectOption('Nord');
  await page.getByLabel(/description/i).fill('Lampadaire éteint depuis trois soirs devant le numéro 8.');
  await page.getByRole('button', { name: /envoyer/i }).click();

  // Page de suivi : on lit la référence créée (SIG-xxx)
  await expect(page.locator('.reference__numero')).toHaveText(/SIG-\d+/);
  const reference = (await page.locator('.reference__numero').textContent()).trim();

  // c) Dashboard : l'agent recherche la référence et prend en charge
  const agent = await context.newPage();
  await agent.goto(DASHBOARD);
  await agent.getByLabel(/recherch/i).fill(reference);
  await agent.getByRole('button', { name: new RegExp(titre) }).click();
  await agent.getByRole('button', { name: 'Prendre en charge' }).click();
  await expect(agent.locator('.detail .statut')).toHaveText('En cours');

  // d) Suivi citoyen : le nouveau statut est visible
  await page.reload();
  await expect(page.locator('.statut')).toHaveText('En cours de traitement');
});