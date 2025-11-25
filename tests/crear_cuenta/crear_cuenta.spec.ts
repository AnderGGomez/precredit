import { test, expect } from '@playwright/test';
import { credenciales } from '../../config/test_data';
import { LoginPage } from '../../pages/loginPage';
import { CrearCuentaPage } from '../../pages/crearCuentaPage';

const testData = {
    users: {
        new: {
            email: 'administrador.company.qa007@yopmail.com',
            password: 'Hola1234*'
        }
    },
    companies: [
        {
            razonSocial: "Empresa QA 001",
            telefono: "1234567890"
        },
        {
            razonSocial: "Empresa QA 002",
            telefono: "1234567891"
        },
    ],
    companiesCharacteristics: [
        {
            tamano: "Emprendimiento (1-10)",
            sector: "Agro",
            actividad: "Ofrecer créditos a clientes",
            antiguedad: "45"
        }
    ]
}

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.goToRegistration();
});

test('crear cuenta con usuario registrado', async ({ page }) => {
    const { email, password } = { ...credenciales.users.registered };
    const crearCuentaPage = new CrearCuentaPage(page);

    await crearCuentaPage.fillRegistrationForm(email, password);
    await crearCuentaPage.submitRegistration();
    await crearCuentaPage.verifyToastMessage('Este correo ya está registrado.');
});

test('crear cuenta con usuario nuevo', async ({ page }) => {

    const { email, password } = { ...testData.users.new }
    const { razonSocial, telefono } = { ...testData.companies[0] }
    const { tamano, sector, actividad, antiguedad } = { ...testData.companiesCharacteristics[0] }

    const crearCuentaPage = new CrearCuentaPage(page);

    await crearCuentaPage.fillRegistrationForm(email, password);
    await crearCuentaPage.submitRegistration();

    await page.waitForURL('auth/complementary-form');
    await expect(page).toHaveURL('auth/complementary-form');

    await crearCuentaPage.continueFromInitialModal();
    await crearCuentaPage.fillCompanyInfo(razonSocial, telefono);

    await crearCuentaPage.fillCompanyCharacteristics(tamano, sector, actividad, antiguedad);
    await crearCuentaPage.completeAccountCreation();


    await crearCuentaPage.verifyEmptyState();
});


test('cancelar la creación de una cuenta', async ({ page }) => {
    const { email, password } = { ...testData.users.new };
    const { razonSocial, telefono } = { ...testData.companies[0] };
    const crearCuentaPage = new CrearCuentaPage(page);

    await crearCuentaPage.fillRegistrationForm(email, password);
    await crearCuentaPage.submitRegistration();

    await crearCuentaPage.continueFromInitialModal();
    await crearCuentaPage.fillCompanyInfo(razonSocial, telefono);

    await crearCuentaPage.clickCancelar();
    await crearCuentaPage.confirmCancelModal();

    await crearCuentaPage.modal.getByRole('button', { name: 'Cancelar' }).click();
    await crearCuentaPage.verifyStepperContent('Características de la empresa');

    await crearCuentaPage.clickCancelar();
    await crearCuentaPage.clickSalirSinGuardar();

    await expect(page.getByRole('heading')).toContainText('Iniciar sesión');

    const loginPage = new LoginPage(page);
    await loginPage.goToRegistration();

    await crearCuentaPage.fillRegistrationForm(email, password);
    await crearCuentaPage.submitRegistration();
    await crearCuentaPage.continueFromInitialModal();
});