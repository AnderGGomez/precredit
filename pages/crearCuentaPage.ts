import { Page, Locator, expect } from '@playwright/test';

export class CrearCuentaPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly termsCheckbox: Locator;
    readonly crearCuentaButton: Locator;
    readonly toast: Locator;
    
    // Modal inicial
    readonly modal: Locator;
    readonly modalContinuarButton: Locator;
    
    // Información de la empresa (paso 1)
    readonly telefonoInput: Locator;
    readonly razonSocialInput: Locator;
    readonly continuarButton: Locator;
    
    // Características de la empresa (paso 2)
    readonly stepper: Locator;
    readonly tamanoSelector: Locator;
    readonly sectorSelector: Locator;
    readonly objetivoSelector: Locator;
    readonly diasCarteraInput: Locator;
    readonly finalizarButton: Locator;
    readonly cancelarButton: Locator;
    
    // Modal final
    readonly empezarAhoraButton: Locator;
    readonly salirSinGuardarButton: Locator;
    
    // Empty state
    readonly emptyStateCard: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('input[type="email"]');
        this.passwordInput = page.locator('input[type="password"]');
        this.termsCheckbox = page.getByRole('checkbox', { name: 'Acepto los Términos de' });
        this.crearCuentaButton = page.getByRole('button', { name: 'Crear cuenta' });
        this.toast = page.locator('app-toast');
        
        this.modal = page.locator('app-modal');
        this.modalContinuarButton = page.locator('app-modal').getByRole('button', { name: 'Continuar' });
        
        this.telefonoInput = page.getByRole('spinbutton');
        this.razonSocialInput = page.getByRole('textbox', { name: 'Ingresar' });
        this.continuarButton = page.getByRole('button', { name: 'Continuar' });
        
        this.stepper = page.locator('stepper');
        this.tamanoSelector = page.locator('app-selector').filter({ hasText: 'Tamaño* Seleccione una opción' });
        this.sectorSelector = page.locator('app-selector').filter({ hasText: 'Sector o industria*' });
        this.objetivoSelector = page.locator('app-selector').filter({ hasText: 'Uso* Seleccione una opción' }).getByRole('button')
        this.diasCarteraInput = page.getByPlaceholder('Ingresar');
        this.finalizarButton = page.getByRole('button', { name: 'Finalizar' });
        this.cancelarButton = page.getByRole('button', { name: 'Cancelar' });
        
        this.empezarAhoraButton = page.getByRole('button', { name: 'Empezar ahora' });
        this.salirSinGuardarButton = page.getByRole('button', { name: 'Salir sin guardar' });
        
        this.emptyStateCard = page.locator('empty-state-card');
    }

    async fillRegistrationForm(email: string, password: string) {
        await this.emailInput.click();
        await this.emailInput.fill(email);
        await this.passwordInput.click();
        await this.passwordInput.fill(password);
        await this.termsCheckbox.check();
    }

    async submitRegistration() {
        await this.crearCuentaButton.click();
    }

    async verifyToastMessage(message: string) {
        await expect(this.toast).toContainText(message);
    }

    async verifyModalMessage(message: string) {
        await expect(this.modal).toContainText(message);
    }

    async continueFromInitialModal() {
        await this.verifyModalMessage('¡Tu cuenta está casi lista!');
        await this.modalContinuarButton.click();
    }

    async fillCompanyInfo(razonSocial: string, telefono: string) {
        await this.telefonoInput.click();
        await this.telefonoInput.pressSequentially(telefono, {delay:100});
        await this.razonSocialInput.click();
        await this.razonSocialInput.fill(razonSocial);
        await this.continuarButton.click();
    }

    async verifyStepperContent(text: string) {
        await expect(this.stepper).toContainText(text);
    }

    async selectTamano(tamano: string) {
        await this.tamanoSelector.getByRole('button').click();
        await this.page.getByText(tamano).click();
    }

    async selectSector(sector: string) {
        await this.sectorSelector.getByRole('button').click();
        await this.page.getByText(sector).click();
    }

    async selectObjetivo(objetivo: string) {
        await this.objetivoSelector.click();
        await this.page.getByText(objetivo).click();
    }

    async fillDiasCartera(dias: string) {
        await this.diasCarteraInput.click();
        await this.diasCarteraInput.fill(dias);
    }

    async fillCompanyCharacteristics(tamano: string, sector: string, objetivo: string, diasCartera: string) {
        await this.verifyStepperContent('Características de la empresa');
        await this.selectTamano(tamano);
        await this.selectSector(sector);
        await this.selectObjetivo(objetivo);
        await this.fillDiasCartera(diasCartera);
        await this.finalizarButton.click();
    }

    async completeAccountCreation() {
        await this.verifyModalMessage('¡Configuración completa!');
        await this.verifyModalMessage('Empezar ahora');
        await this.empezarAhoraButton.click();
    }

    async verifyEmptyState() {
        await expect(this.emptyStateCard).toContainText('Aún no tienes productos creados');
    }

    async clickCancelar() {
        await this.cancelarButton.click();
    }

    async confirmCancelModal() {
        await this.verifyModalMessage('¿Deseas cancelar?');
        await this.verifyModalMessage('Solo faltan unos pasos para completar tu cuenta en PRECREDIT Advanced. Salir ahora dejará tu registro incompleto.');
    }

    async clickSalirSinGuardar() {
        await this.salirSinGuardarButton.click();
    }

    async waitForComplementaryFormURL() {
        await this.page.waitForURL('https://qa.pre-credit.com/auth/complementary-form');
        await expect(this.page).toHaveURL('https://qa.pre-credit.com/auth/complementary-form');
    }
}
