import { test, expect } from '@playwright/test';
import { credenciales } from '../../../config/test_data';

const testData = {
    users: {
        new: {
            name: 'humberto Cardona',
            identification: '9876543454',
            email: 'humberto.cardona.company.qa@yopmail.com',
            telefono: '12345678',
            rol: 'Auditoría y Riesgos'
        },
        register:{
            name: 'Admin Qa Cliente',
            email: 'administrador.company.qa@yopmail.com',
            rol: 'Administrador Cliente'
        },
        emailDuplicado: {
            name: 'Ramiro Cardona',
            identification: '9876543455',
            email: 'humberto.cardona.company.qa@yopmail.com',
            telefono: '12345678',
            rol: 'Auditoría y Riesgos'
        },
        identificacionDuplicada: {
            name: 'Ramiro Cardona',
            identification: '9876543454',
            email: 'ramiro.cardona.company.qa@yopmail.com',
            telefono: '12345678',
            rol: 'Auditoría y Riesgos'
        },
    }
};

test.beforeEach(async ({ page }) => {
    const url = 'auth/login';
    const { email, password } = credenciales.users.registered;

    await page.goto(url);
    await page.locator('input[type="email"]').click();
    await page.locator('input[type="email"]').fill(email);
    await page.locator('input[type="password"]').click();
    await page.locator('input[type="password"]').fill(password);
    await page.getByRole('button', { name: 'Iniciar sesión' }).click();
    await expect(page.getByRole('list')).toContainText('Productos');
});

test('crear un nuevo usuario con datos validos', async ({ page }) => {

    const { name, identification, email, telefono, rol } = { ...testData.users.new };

    await page.locator('a').filter({ hasText: 'Organización' }).click();
    await page.getByRole('link', { name: 'Usuarios' }).click();
    await expect(page.locator('#tab-0')).toContainText('Usuarios');
    await expect(page.locator('app-buttons')).toContainText('Crear usuario');

    await page.getByRole('button', { name: '窱 Crear usuario' }).click();
    await page.getByRole('textbox', { name: 'Ingresa el nombre' }).click();
    await page.getByRole('textbox', { name: 'Ingresa el nombre' }).fill(name);
    await page.getByRole('textbox', { name: 'Ingresa la identificación' }).click();
    await page.getByRole('textbox', { name: 'Ingresa la identificación' }).fill(identification);
    await page.getByRole('textbox', { name: 'Ingresa el correo electrónico' }).click();
    await page.getByRole('textbox', { name: 'Ingresa el correo electrónico' }).fill(email);
    await page.getByRole('spinbutton').click();
    await page.getByRole('spinbutton').fill(telefono);
    await page.getByRole('button', { name: 'Seleccione una opción... ' }).click();
    await page.getByText(rol).click();
    await page.getByRole('button', { name: 'Seleccione una opción... ' }).click();
    await page.getByRole('button', { name: 'Seleccione una opción... ' }).click();
    await page.getByRole('button', { name: 'Guardar' }).click();
    await expect(page.locator('app-toast')).toContainText('El correo de activación fue enviado con éxito.');
    await page.getByRole('textbox', { name: 'Buscar...' }).click();
    await page.getByRole('textbox', { name: 'Buscar...' }).fill(name);
    await expect(page.locator('tbody')).toContainText(email);
    await expect(page.locator('tbody')).toContainText(rol);
    await expect(page.locator('tbody')).toContainText(name);
});



test('crear un nuevo usuario con email duplicado', async ({ page }) => {

    const { name, identification, email, telefono, rol } = { ...testData.users.emailDuplicado };
    const {email: emailExistente} = { ...testData.users.register };

    await page.locator('a').filter({ hasText: 'Organización' }).click();
    await page.getByRole('link', { name: 'Usuarios' }).click();
    await expect(page.locator('#tab-0')).toContainText('Usuarios');
    await expect(page.locator('app-buttons')).toContainText('Crear usuario');

    await page.getByRole('button', { name: '窱 Crear usuario' }).click();
    await page.getByRole('textbox', { name: 'Ingresa el nombre' }).click();
    await page.getByRole('textbox', { name: 'Ingresa el nombre' }).fill(name);
    await page.getByRole('textbox', { name: 'Ingresa la identificación' }).click();
    await page.getByRole('textbox', { name: 'Ingresa la identificación' }).fill(identification);
    await page.getByRole('textbox', { name: 'Ingresa el correo electrónico' }).click();
    await page.getByRole('textbox', { name: 'Ingresa el correo electrónico' }).fill(emailExistente);
    await page.getByRole('spinbutton').click();
    await page.getByRole('spinbutton').fill(telefono);
    await page.getByRole('button', { name: 'Seleccione una opción... ' }).click();
    await page.getByText(rol).click();
    await page.getByRole('button', { name: 'Seleccione una opción... ' }).click();
    await page.getByRole('button', { name: 'Seleccione una opción... ' }).click();
    await page.getByRole('button', { name: 'Guardar' }).click();
      await expect(page.locator('app-toast')).toContainText('El correo electrónico ya está registrado.');
});

test('crear un nuevo usuario con identificación duplicada', async ({ page }) => {

    const { name, identification, email, telefono, rol } = { ...testData.users.identificacionDuplicada };

    await page.locator('a').filter({ hasText: 'Organización' }).click();
    await page.getByRole('link', { name: 'Usuarios' }).click();
    await expect(page.locator('#tab-0')).toContainText('Usuarios');
    await expect(page.locator('app-buttons')).toContainText('Crear usuario');

    await page.getByRole('button', { name: '窱 Crear usuario' }).click();
    await page.getByRole('textbox', { name: 'Ingresa el nombre' }).click();
    await page.getByRole('textbox', { name: 'Ingresa el nombre' }).fill(name);
    await page.getByRole('textbox', { name: 'Ingresa la identificación' }).click();
    await page.getByRole('textbox', { name: 'Ingresa la identificación' }).fill(identification);
    await page.getByRole('textbox', { name: 'Ingresa el correo electrónico' }).click();
    await page.getByRole('textbox', { name: 'Ingresa el correo electrónico' }).fill(email);
    await page.getByRole('spinbutton').click();
    await page.getByRole('spinbutton').fill(telefono);
    await page.getByRole('button', { name: 'Seleccione una opción... ' }).click();
    await page.getByText(rol).click();
    await page.getByRole('button', { name: 'Seleccione una opción... ' }).click();
    await page.getByRole('button', { name: 'Seleccione una opción... ' }).click();
    await page.getByRole('button', { name: 'Guardar' }).click();
    await expect(page.locator('app-toast')).toContainText('El número de identificación ya está registrado.');
});



