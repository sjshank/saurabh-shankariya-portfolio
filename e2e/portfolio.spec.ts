import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import architectures from '../content/architectures.json' with { type: 'json' };
import assistant from '../content/assistant.json' with { type: 'json' };
import experience from '../content/experience.json' with { type: 'json' };
import profile from '../content/profile.json' with { type: 'json' };
import projects from '../content/projects.json' with { type: 'json' };
import site from '../content/site.json' with { type: 'json' };

const firstProject = projects.items[0]!;
const secondRole = experience.items[1]!;
const secondDiagram = architectures.items[1]!;
const diagramAfterSecond = architectures.items[2 % architectures.items.length]!;
const nextDiagramAction = assistant.actions.find(({ type }) => type === 'next-diagram')!;

const palette = (page: Page) => page.getByRole('dialog', { name: assistant.title });
const askAi = (page: Page) => page.getByRole('button', { name: new RegExp(`^${site.askAiLabel}`) });

let problems: string[];

test.beforeEach(async ({ page }) => {
  problems = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text());
  });
});

test.afterEach(() => {
  expect(problems, 'browser errors, including CSP violations').toEqual([]);
});

test('renders every project and role from the content files', async ({ page }) => {
  await page.goto('/');
  for (const { title } of projects.items) {
    await expect(page.getByRole('heading', { name: title })).toBeVisible();
  }
  await expect(page.getByRole('tab')).toHaveCount(experience.items.length);
});

test('opens the palette with the keyboard and streams an answer', async ({ page }) => {
  await page.goto('/');
  await expect(async () => {
    await page.keyboard.press('ControlOrMeta+k');
    await expect(palette(page)).toBeVisible({ timeout: 500 });
  }).toPass();
  await expect(palette(page).getByRole('textbox')).toBeFocused();

  const preset = assistant.presets[1]!;
  await palette(page).getByRole('textbox').fill(preset.tag);
  await palette(page).getByRole('button', { name: preset.query }).click();
  await expect(palette(page).getByText(assistant.completeLabel)).toBeVisible({ timeout: 10_000 });
  await expect(palette(page)).toContainText(preset.lines.at(-1)!);

  await page.keyboard.press('Escape');
  await expect(palette(page)).toBeHidden();
});

test('Escape closes only the top layer and focus returns to the card', async ({ page }) => {
  await page.goto('/');
  const card = page.getByRole('button', { name: firstProject.title, exact: true });
  const drawer = page.getByRole('dialog', { name: firstProject.title });
  await card.click();
  await expect(drawer).toContainText(firstProject.challenge);

  await page.keyboard.press('ControlOrMeta+k');
  await expect(palette(page).getByRole('textbox')).toBeFocused();
  // Radix reorders its layers one render after focus moves.
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
  );
  await page.keyboard.press('Escape');
  await expect(palette(page)).toBeHidden();
  await expect(drawer).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(card).toBeFocused();
});

test('moves from the drawer to the palette', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: firstProject.title, exact: true }).click();
  await page.getByRole('button', { name: projects.labels.askAi }).click();
  await expect(palette(page)).toBeVisible();
  await expect(palette(page).getByRole('textbox')).toBeFocused();
});

test('switches diagrams and selects nodes with mouse and keyboard', async ({ page }) => {
  await page.goto('/');
  const map = page.locator('#architecture-map');
  await map.getByRole('button', { name: secondDiagram.label }).click();
  await expect(map).toContainText(secondDiagram.nodes[0]!.note);

  const node = secondDiagram.nodes[1]!;
  await map.getByRole('button', { name: `${node.label} ${node.sub}` }).focus();
  await page.keyboard.press('Enter');
  await expect(map).toContainText(node.note);

  await askAi(page).click();
  await palette(page).getByRole('button', { name: nextDiagramAction.label }).click();
  await expect(map).toContainText(diagramAfterSecond.nodes[0]!.note);
});

test('shows the selected role', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: secondRole.company }).click();
  const details = page.getByRole('tabpanel');
  await expect(details).toHaveCount(1);
  await expect(details).toContainText(secondRole.bullets[0]!);
});

test('copies the email address', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.getByRole('button', { name: profile.labels.copyEmail }).click();
  await expect(page.getByRole('status')).toContainText(site.toast.copied);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(profile.email);
});

test('remembers the theme and applies it before the page renders', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('portfolio-theme', 'dark'));
  await page.reload();
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: /^Theme: dark/ }).click();
  await expect(root).toHaveAttribute('data-theme', 'light');

  await page.reload({ waitUntil: 'commit' });
  await page.waitForSelector('h1');
  await expect(root).toHaveAttribute('data-theme', 'light');
});

test('System theme follows the device', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-theme', 'system'));
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.getByRole('button', { name: /^Theme: system/ })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

for (const theme of ['dark', 'light']) {
  test(`has no accessibility violations in ${theme} mode`, async ({ page }) => {
    await page.addInitScript((value) => localStorage.setItem('portfolio-theme', value), theme);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    await page.getByRole('button', { name: firstProject.title, exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    expect((await new AxeBuilder({ page }).include('[role=dialog]').analyze()).violations).toEqual(
      [],
    );
    await page.keyboard.press('Escape');

    await askAi(page).click();
    await palette(page).getByRole('button', { name: assistant.presets[0]!.query }).click();
    expect((await new AxeBuilder({ page }).include('[role=dialog]').analyze()).violations).toEqual(
      [],
    );
  });
}

test('does not scroll sideways', async ({ page }) => {
  await page.goto('/');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test('sends security headers', async ({ request }) => {
  const response = await request.get('/');
  const headers = response.headers();
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(await response.text()).toContain('http-equiv="Content-Security-Policy"');
});

test('serves the 404 page for unknown addresses', async ({ page }) => {
  const response = await page.goto('/missing-page');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: site.notFound.title })).toBeVisible();
  // The browser logs the expected 404 itself.
  problems = problems.filter((problem) => !problem.includes('status of 404'));
});
