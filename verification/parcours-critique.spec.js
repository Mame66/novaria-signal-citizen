
import { test, expect } from '@playwright/test';

const LANDING = process.env.LANDING_URL ?? 'http://127.0.0.1:8080';
const DASHBOARD = process.env.DASHBOARD_URL ?? 'http://127.0.0.1:5173';

test('un signalement déposé côté citoyen est traité par un agent', async ({ page, context }) => {
  await page.goto(LANDING);
  await page.getByRole('link', { name: 'Signaler un problème' }).first().click();

  await page.getByRole('button', { name: /envoyer/i }).click();
  await expect(page.getByLabel(/titre/i)).toHaveAttribute('aria-invalid', 'true');

  const titre = `Essai auto ${Date.now()}`;
  await page.getByLabel(/titre/i).fill(titre);
  await page.getByRole('button', { name: /envoyer/i }).click();
  const reference = (await page.getByText(/SIG-\d+/).first().textContent()).match(/SIG-\d+/)[0];

  const agent = await context.newPage();
  await agent.goto(DASHBOARD);
  await agent.getByLabel(/recherch/i).fill(reference);
  await agent.getByRole('button', { name: new RegExp(titre) }).click();
  await agent.getByRole('button', { name: 'Prendre en charge' }).click();
  await expect(agent.getByText('En cours').first()).toBeVisible();
});
