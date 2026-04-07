import { Page } from '@playwright/test';

export class RegisterPage {
  constructor(private page: Page) {}

  firstName = 'input[name="customer.firstName"]';
  lastName = 'input[name="customer.lastName"]';
  address = 'input[name="customer.address.street"]';
  city = 'input[name="customer.address.city"]';
  state = 'input[name="customer.address.state"]';
  zipCode = 'input[name="customer.address.zipCode"]';
  phone = 'input[name="customer.phoneNumber"]';
  ssn = 'input[name="customer.ssn"]';
  username = 'input[name="customer.username"]';
  password = 'input[name="customer.password"]';
  confirmPassword = 'input[name="repeatedPassword"]';
  registerBtn = 'input[value="Register"]';

  async goto(url: string) {
    await this.page.goto(url);
  }

  async register(userData: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
    ssn: string;
    username: string;
    password: string;
  }) {
    await this.page.fill(this.firstName, userData.firstName);
    await this.page.fill(this.lastName, userData.lastName);
    await this.page.fill(this.address, userData.address);
    await this.page.fill(this.city, userData.city);
    await this.page.fill(this.state, userData.state);
    await this.page.fill(this.zipCode, userData.zipCode);
    await this.page.fill(this.phone, userData.phone);
    await this.page.fill(this.ssn, userData.ssn);
    await this.page.fill(this.username, userData.username);
    await this.page.fill(this.password, userData.password);
    await this.page.fill(this.confirmPassword, userData.password);
    await this.page.click(this.registerBtn);
  }
}