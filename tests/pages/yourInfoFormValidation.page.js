import { YourInfoPage } from './yourInfo.page.js';

export class YourInfoFormValidationPage extends YourInfoPage {
  constructor(page) {
    super(page);
    this.continueButton = page.locator('[data-test="continue"]');
  }

  async fillInformation(firstName, lastName, postalCode) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
  }

  async continueCheckout() {
    await this.continueButton.click();
  }
}
