import { test, expect } from '@playwright/test';

// refactor: extract login page locators
const getLoginPageLocators = (page) => ({
  loginPageEmailField: page.locator('#email'),
  loginPagePasswordField: page.locator('#password'),
  loginPageSubmitButton: page.locator('button[type="submit"]'),
});

const testEmail = process.env.TEST_EMAIL;
const testPassword = process.env.TEST_PASSWORD;

// cmd
// set TEST_EMAIL=email
// set TEST_PASSWORD=password
// npx playwright test tests/module4-ui-suite.spec.js

// Крок 2. Локатори та перший тест: успішний вхід
test.describe('Вхід в Tasteorama (Крок 2)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/login');
  });

  test('успішний вхід переводить на головну сторінку', async ({ page }) => {
    const { loginPageEmailField, loginPagePasswordField, loginPageSubmitButton } = getLoginPageLocators(page);

    await loginPageEmailField.fill(testEmail);
    await loginPagePasswordField.fill(testPassword);
    await loginPageSubmitButton.click();

    await expect(page).toHaveURL('/');
  });

  // Крок 3. Тест: неправильний пароль
  test('неправильний пароль показує помилку та не переводить на головну', async ({ page }) => {
    const { loginPageEmailField, loginPagePasswordField, loginPageSubmitButton } = getLoginPageLocators(page);

    await loginPageEmailField.fill(testEmail);
    await loginPagePasswordField.fill('incorPass26#');
    await loginPageSubmitButton.click();

    await expect(page.locator('[role="alert"]')).toHaveText('UnauthorizedError');
    // comment: message 'UnauthorizedError' is static -> .toHaveText() exact match is appropriate
    await expect(page).toHaveURL('/auth/login');
  });
});
// Running 6 tests using 4 workers
//  6 passed (16.6s)

// Крок 4. Другий describe: перша картка списку рецептів
test.describe('перша картка списку рецептів', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('перша картка списку рецептів видима', async ({ page }) => {
    // all articles .toBeVisible(); -> strict mode violation
    await expect(page.locator('article')).not.toHaveCount(0); // список не порожній

    await expect(page.locator('article').first()).toBeVisible();
    // коментар: вибір за позицією законний, оскільки порядок є частиною вимоги: саме перша 
    // картка, а не будь-яка інша, має бути видимою
  });

  // Крок 5. Тест: дія змінює стан елемента
  test('після вибору фільтра кнопка "Reset filters" стає активною', async ({ page }) => {
    const categoryFilter = page.getByText('Category', { exact: true });
    const resetFiltersButton = page.getByRole('button', { name: 'Reset filters', exact: true });
    // коментар з обраними локаторами: пріоритет — вбудовані Playwright-локатори getBy..., 
    // тому, що вони відображають те, як користувач взаємодіє з вебзастосунком (зрозуміла 
    // роль button і доступна 'Reset filters' назва), а не як він реалізований (data-testid).

    await page.getByRole('button', { name: 'Filters' }).click();

    await expect(resetFiltersButton).toBeDisabled();

    await categoryFilter.click();
    await page.getByRole('option', { name: 'Breakfast' }).click();
    await expect(resetFiltersButton).toBeEnabled();
  });

  test('після переходу на другу сторінку пагінації кнопка "previous page" стає активною', async ({ page }) => {
    const previousPageButton = page.getByRole('button', { name: 'previous page' });
    const nextPageButton = page.locator('button').filter({ hasText: '2', exact: true});
    
    await expect(previousPageButton).toBeDisabled();

    await nextPageButton.click();
    await expect(previousPageButton).toBeEnabled();
  });
});

test('п`ятий тест', async ({ page }) => {
  await page.goto('/');

  const targetSelectedRecipeBtn = page
    .getByRole('article')
    .filter({ hasText: 'Moussaka' })
    .getByRole('button', { name: 'Learn more' });

  await targetSelectedRecipeBtn.click();

  await expect(page).toHaveURL(/\/recipes\/\d+$/); // перевірка адреси регулярним виразом 
  // /\/recipes\/\d+$/ не прив'язаний до конкретного числа, дозволяє перевірити, що ми на 
  // сторінці рецепта з будь-яким id
});

// Running 18 tests using 4 workers
//  18 passed (36.2s)