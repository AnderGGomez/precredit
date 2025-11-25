import { test, expect } from '@playwright/test';
import { credenciales } from '../../config/test_data';
import { PasswordRecoveryPage } from '../../pages/passwordRecoveryPage';
import { YopmailPage } from '../../pages/yopmailPage';
const testData = {
    users: {
        noRegistered: {
            email: 'nonregistered@yopmail.com',
            password: 'Hola1234*'
        }
    }
}


test.beforeEach(async ({ page }) => {
    const passwordRecoveryPage = new PasswordRecoveryPage(page);
    await passwordRecoveryPage.goto();
});


test('recuperar contraseña con usuario registrado', async ({ page }) => {
    const { email } = credenciales.users.registered;
    const passwordRecoveryPage = new PasswordRecoveryPage(page);
    const yopmailPage = new YopmailPage(page);

    await passwordRecoveryPage.requestPasswordRecovery(email);
    await passwordRecoveryPage.verifySuccessMessage();
    
    await yopmailPage.goto();
    await yopmailPage.checkInbox(email);
    await yopmailPage.verifyEmailReceived('Restablecer contraseña');
});


test('recuperar contraseña con usuario no registrado', async ({ page }) => {
    const { email } = testData.users.noRegistered;
    const passwordRecoveryPage = new PasswordRecoveryPage(page);
    const yopmailPage = new YopmailPage(page);

    await passwordRecoveryPage.requestPasswordRecovery(email);
    await passwordRecoveryPage.verifySuccessMessage();
    
    await yopmailPage.goto();
    await yopmailPage.checkInbox(email);
    await yopmailPage.verifyEmptyInbox();
});