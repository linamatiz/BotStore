import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly contactMenuLink: Locator;
  readonly contactModal: Locator;
  readonly contactEmailInput: Locator;
  readonly contactNameInput: Locator;
  readonly messageInput: Locator;
  readonly sendMessageButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.contactMenuLink = page.getByRole('link', { name: 'Contact' });

    this.contactModal = page.locator('#exampleModal');

    this.contactEmailInput = page.locator('#recipient-email');
    this.contactNameInput = page.locator('#recipient-name');
    this.messageInput = page.locator('#message-text');

    this.sendMessageButton = page.getByRole('button', { name: 'Send message' });
  }

  async goto() {
    await this.page.goto('https://www.demoblaze.com/index.html');
  }

  async openContactModal() {
    await this.contactMenuLink.click();

    await this.contactModal.waitFor({ state: 'visible', timeout: 5000 });
  }

  async fillContactForm(email: string, name: string, message: string) {
    await this.contactEmailInput.fill(email);
    await this.contactNameInput.fill(name);
    await this.messageInput.fill(message);
  }

  async clickSendMessage() {
    await this.sendMessageButton.click();
  }
}