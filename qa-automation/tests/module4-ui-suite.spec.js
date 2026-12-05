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

    await expect(page).not.toHaveURL('/');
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
    await page.goto('http://localhost:5173/');
  });

  test('перша картка списку рецептів видима', async ({ page }) => {
    // знайди картки локатором article, перевір, що список не порожній 6ез циклу, одним 
    // асертом на кількість
    // await expect(page.locator('article')).toBeVisible(); -> strict mode violation

    // перевір видимість першої картки
    await expect(page.locator('article').first()).toBeVisible();
    // коментар: вибір за позицією законний, оскільки порядок є частиною вимоги: саме перша 
    // картка, а не будь-яка інша, має бути видимою
  });

  // Крок 5. Тест: дія змінює стан елемента
  test('після вибору фільтра кнопка "Reset filters" стає активною', async ({ page }) => {
    // локатори обох елементів
    // <div class="...-tf9rhj-singleValue">Category</div>
    const categoryFilter = await page.getByText('Category');
    // <button type="button" class="..._Isidl " data-testid="Reset filters button" disabled="">Reset filters</button>
    const resetFiltersButton = await page.getByText('Reset filters');
    // коментар з обраними локаторами: пріоритет — вбудовані Playwright-локатори getBy... 

    await page.getByRole('button', { name: 'Filters' }).click();

    // «Reset filters»: до вибору фільтра - заблокована
    await expect(resetFiltersButton).toBeDisabled();

    // дія і перевірка зміну стану
    await categoryFilter.click();
    await page.getByRole('option', { name: 'Breakfast' }).click();
    await expect(resetFiltersButton).toBeEnabled();
  });

  test('після переходу на другу сторінку пагінації кнопка "previous page" стає активною', async ({ page }) => {
    // <button disabled="" class="Pagination-module_arrow_rGon0" aria-label="previous page">...</button>
    const previousPageButton = await page.getByRole('button', { name: 'previous page' });
    // <button class="Pagination-module_pageBtn_uAcAP Pagination-module_active_1kqsJ">1</button>
    const nextPageButton = await page.locator('button').filter({ hasText: '2'});
    
    // на першій сторінці aria-label="previous page" заблокована
    await expect(previousPageButton).toBeDisabled();

    // після переходу далі стає активною
    await nextPageButton.click();
    await expect(previousPageButton).toBeEnabled();
  });
});

test('п`ятий тест', async ({ page }) => {
  await page.goto('http://localhost:5173/');

  // Обираємо конкретний рецепт за назвою
  const targetSelectedRecipeBtn = page
    .getByRole('article')
    .filter({ hasText: 'Moussaka' })
    .getByRole('button', { name: 'Learn more' });

  // Відкриваємо сторінку рецепта
  await targetSelectedRecipeBtn.click();

  // Перевіряємо адресу регулярним виразом
  await expect(page).toHaveURL(/\/recipes\/274$/);
});