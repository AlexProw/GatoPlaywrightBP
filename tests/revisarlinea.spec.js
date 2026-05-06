import { test, expect } from '@playwright/test';
//import dotenv from 'dotenv';
//import path from 'path';

//dotenv.config({ path: path.resolve(__dirname, '.env') });

const CURP = process.env.CURP

test('Redes Altan', async ({ page }) => {
  await page.goto('https://rnu.altanredes.com/consulta');
  await page.getByText('Introduce los datos').click();
  await page.getByRole('textbox', { name: 'CURP' }).fill(CURP); //XXX: Change this to env var
  await page.getByRole('checkbox', { name: 'Acepto los Términos y' }).check();
  await page.getByRole('checkbox', { name: 'Acepto el Aviso de Privacidad' }).check();
  await page.getByRole('button', { name: 'Click to verify you\'re a human' }).click();
  await page.getByRole('button', { name: 'Buscar' }).click();
  await expect(page.getByText('No se encontraron líneas')).toBeVisible()
});

test('Freedom Pop', async ({ page }) => {
  await page.goto('https://vinculatulinea.com/freedompop/welcome');
  //await expect(page.getByRole('button', { name: 'Consulta de líneas' })).toBeVisible()
  await page.getByRole('button', { name: 'Consulta de líneas' }).click();
  await page.getByLabel('Regimen fiscal').selectOption('FISICA');
  await page.getByRole('textbox', { name: 'CURP o Pasaporte' }).fill(CURP);
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByText('La información que ingresaste')).toContainText("no cuenta con líneas asociadas")
});

test('NEWWW | Link Movil | Red Aguila', async ({ page }) => {
  await page.goto('https://core.newww.mx/consulta-vinculacion/');
  await page.getByRole('textbox', { name: 'Ej: GARC850101HDFRRL09' }).click();
  await page.getByRole('textbox', { name: 'Ej: GARC850101HDFRRL09' }).fill(CURP);
  await page.getByRole('checkbox', { name: 'He leído y acepto los Té' }).check();
  await page.getByRole('button', { name: 'BUSCAR MIS LÍNEAS' }).click();
  await page.getByRole('heading', { name: 'Error' }).click();
  await expect(page.getByText('No se encontraron registros')).toBeVisible();
});

test('Mega Movil', async ({ page }) => {
  await page.goto('https://consultavinculacion.megamovil.mx/');
  await page.getByRole('textbox', { name: 'Ingresa tu CURP o RFC' }).click();
  await page.getByRole('textbox', { name: 'Ingresa tu CURP o RFC' }).fill(CURP);
  await page.getByRole('checkbox', { name: 'He leído y acepto el Aviso de' }).check();
  await page.getByRole('button', { name: 'CONSULTAR' }).click();
  await expect(page.getByText('La CURP ingresada no cuenta')).toContainText("La CURP ingresada no cuenta con líneas Mega móvil vinculadas.")
});

test('MoBig', async ({ page }) => {
  await page.goto('https://mobig.mx/vinculatulinea/consulta-curp');
  await page.getByRole('button', { name: 'Lo entiendo' }).click();
  await page.getByRole('textbox', { name: 'Ingresa tu CURP o RFC' }).click();
  await page.getByRole('textbox', { name: 'Ingresa tu CURP o RFC' }).fill(CURP);
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByText('No hay números vinculados.').click();
});

test('Femaseisa Bienestar', async ({ page }) => {
  await page.goto('https://femaseisa.com/vinculatulinea/consulta-curp');
  await page.getByRole('textbox', { name: 'CURP* o RFC**' }).click();
  await page.getByRole('textbox', { name: 'CURP* o RFC**' }).fill(CURP);
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByText('No hay números vinculados.').click();
});

test('Nextor Movil', async ({ page }) => {
  await page.goto('https://vinculacion.nextormovil.mx/');
  await page.locator('.checkmark').click();
  await page.getByRole('button', { name: 'Consultar mis vinculaciones' }).click();
  await page.getByRole('textbox', { name: 'Ej: GARC850101HDFRRL09' }).click();
  await page.getByRole('textbox', { name: 'Ej: GARC850101HDFRRL09' }).fill(CURP);
  await page.getByRole('button', { name: 'Buscar' }).click();
  await page.getByRole('heading', { name: 'Sin registros encontrados' }).click();
  await page.getByText('No se encontraron registros').click();
});

test('OUI movil', async ({ page }) => {
  await page.goto('https://vinculatulinea.com/oui/welcome');
  await page.getByRole('button', { name: 'Consulta de líneas' }).click();
  await page.getByLabel('Regimen fiscal').selectOption('FISICA');
  await page.getByRole('textbox', { name: 'CURP o Pasaporte' }).click();
  await page.getByRole('textbox', { name: 'CURP o Pasaporte' }).fill(CURP);
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByText('La información que ingresaste').click(); //La información que ingresaste no cuenta con líneas asociadas 
});

test('Oxio Mobile', async ({ page }) => {
  await page.goto('https://verificar.oxiomobile.com/consultatuslineas');
  await page.getByRole('textbox').click();
  await page.getByRole('textbox').fill(CURP);
  await page.getByRole('button', { name: 'magnifier Buscar' }).click();
  await page.getByRole('heading', { name: 'No se encontraron líneas' }).click();
});

test('Soriup', async ({ page }) => {
  await page.goto('https://www.soriup.mx/consultavinculacion');
  await page.getByRole('textbox', { name: 'Escribe el RFC o CURP del' }).click();
  await page.getByRole('textbox', { name: 'Escribe el RFC o CURP del' }).fill(CURP);
  await page.getByRole('button', { name: 'CONTINUAR' }).click();
  await page.getByRole('cell', { name: 'No hay registros para esa RFC' }).click();
});

test('Virgin Mobile', async ({ page }) => {
  await page.goto('https://virginmobile.mx/v1/consultatulinea');
  await page.getByRole('textbox', { name: 'CURP' }).click();
  await page.getByRole('textbox', { name: 'CURP' }).fill(CURP);
  await page.getByRole('button', { name: 'Consultar' }).click();
  await page.getByText('Sin líneas registradas').click();
  await page.getByText('Actualmente no tienes ninguna').click();
});

test('Weex', async ({ page }) => {
  await page.goto('https://weex.mx/consultalineas.html');
  await page.getByRole('textbox', { name: 'CURP (18 caracteres)' }).click();
  await page.getByRole('textbox', { name: 'CURP (18 caracteres)' }).fill(CURP);
  await page.getByRole('button', { name: 'Consultar' }).click();
  await page.getByText('No se encontraron líneas').click();
});

test('Yo Mobile', async ({ page }) => {
  await page.goto('https://mx.yomobile.com/consulta');
  await page.getByRole('textbox', { name: 'CURP' }).click();
  await page.getByRole('textbox', { name: 'CURP' }).fill(CURP);
  await page.getByRole('button', { name: 'Consulta tus líneas' }).click();
  await page.getByText('No se encontraron líneas para').click();
});

test('Yobi Telecom', async ({ page }) => {
  await page.goto('https://vinculatulinea.com/YobiTelecom/welcome');
  await page.getByRole('button', { name: 'Consulta de líneas' }).click();
  await page.getByLabel('Regimen fiscal').selectOption('FISICA');
  await page.getByRole('textbox', { name: 'CURP o Pasaporte' }).click();
  await page.getByRole('textbox', { name: 'CURP o Pasaporte' }).fill(CURP);
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByText('La información que ingresaste').click();
});