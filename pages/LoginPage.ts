import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  username = 'input[name="username"]';
  password = 'input[name="password"]';
  loginBtn = 'input[value="Log In"]';

  async goto(url: string) {
    await this.page.goto(url);
  }

  async login(user: string, pass: string) {
    await this.page.fill(this.username, user);
    await this.page.fill(this.password, pass);
    await this.page.click(this.loginBtn);
  }
}