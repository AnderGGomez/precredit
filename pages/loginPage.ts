import { Page, Locator, expect } from '@playwright/test';
import { CrearCuentaPage } from './crearCuentaPage';

export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly menuList: Locator;
    readonly registrateLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('input[type="email"]');
        this.passwordInput = page.locator('input[type="password"]');
        this.loginButton = page.getByRole('button', { name: 'Iniciar sesión' });
        this.menuList = page.getByRole('list');
        this.registrateLink = page.getByRole('link', { name: 'Regístrate' });
    }

    async goto() {
        await this.page.goto('auth/login');
    }

    async login(email: string, password: string) {
        await this.emailInput.click();
        await this.emailInput.fill(email);
        await this.passwordInput.click();
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async verifySuccessfulLogin() {
        await expect(this.menuList).toContainText('Productos');
        await expect(this.menuList).toContainText('Crear y administrar');
    }

    async goToRegistration() {
        await this.registrateLink.click();
    }
}