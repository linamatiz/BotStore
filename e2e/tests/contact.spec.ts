import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';


test.describe('funcionalidad de contacto', () => {

  test('CP-01: enviar el formulario de contacto exitosamente', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();

    let alertMessage = '';
    page.on('dialog', async dialog => {
      alertMessage = dialog.message();
      await dialog.accept();
    });

    await homePage.openContactModal();

    await homePage.fillContactForm(
      'qa-test@correo.com',
      'Testing',
      'esta es una prueba tcnica automatizada.'
    );

    await homePage.clickSendMessage();

    expect(alertMessage).toBe('Thanks for the message!!');
  });
});