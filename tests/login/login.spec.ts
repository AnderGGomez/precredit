import { test, expect } from '@playwright/test';
import { credenciales } from '../../config/test_data';
import { LoginPage } from '../../pages/loginPage';

test('Login con credenciales validas', async ({ page }) => {
    const { email, password } = credenciales.users.registered;
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(email, password);
    await loginPage.verifySuccessfulLogin();
});