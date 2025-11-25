import { Page, Locator, expect } from '@playwright/test';

export class PasswordRecoveryPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly sendButton: Locator;
    readonly toastMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.getByRole('textbox', { name: 'Ingresar' });
        this.sendButton = page.getByRole('button', { name: 'Enviar' });
        this.toastMessage = page.locator('app-toast');
    }

    async goto() {
        await this.page.goto('auth/login');
        await this.page.getByRole('link', { name: '¿Olvidaste tu contraseña?' }).click();
    }

    async requestPasswordRecovery(email: string) {
        await this.emailInput.click();
        await this.emailInput.fill(email);
        await this.sendButton.click();
    }

    async verifySuccessMessage() {
        await expect(this.toastMessage).toContainText('Hemos enviado un enlace a tu correo para restablecer tu contraseña.');
    }
}
