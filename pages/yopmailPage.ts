import { Page, Locator, expect } from '@playwright/test';

export class YopmailPage {
    readonly page: Page;
    readonly loginInput: Locator;
    readonly checkMailButton: Locator;
    readonly mailIframe: Locator;
    readonly emptyInboxMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginInput = page.getByRole('textbox', { name: 'Login' });
        this.checkMailButton = page.getByRole('button', { name: '' })
        this.mailIframe = page.locator('iframe[name="ifmail"]');
        this.emptyInboxMessage = page.locator('#message');
    }

    async goto() {
        await this.page.goto('https://yopmail.com/es/');
    }

    async checkInbox(email: string) {
        await this.loginInput.click();
        await this.loginInput.fill(email);
        await this.checkMailButton.click();
    }

    async verifyEmailReceived(subject: string) {
        const mailContent = this.mailIframe.contentFrame().locator('#mail');
        await expect(mailContent).toContainText(subject);
    }

    async verifyEmptyInbox() {
        await expect(this.emptyInboxMessage).toContainText('Esta bandeja de entrada está vacía');
    }
}
