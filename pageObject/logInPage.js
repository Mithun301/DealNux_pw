import { loginData } from '../testData/logInData';


export class LogInPage {
    constructor(page) {
        this.page = page;

        this.loginButton = page.locator("//button[text()='Sign In']");
        this.email = page.locator("//input[@id='email']");
        this.password = page.locator("//input[@id='password']");
        this.submitButton = page.locator("//button[@type='submit']");
        this.acceptButton = page.getByRole('button', { name: 'Accept All' });


        
    }
    async acceptCookies() {
        await this.acceptButton.waitFor({ state: 'visible' });
        await this.acceptButton.click();
    }

    async clickLoginButton() {
        await this.loginButton.waitFor({ state: 'visible' });
        await this.loginButton.click();
    }

    async validLogin(Email = loginData.valid.Email, Password = loginData.valid.Password) {
        await this.email.click();
        await this.email.fill(Email);
        await this.password.click();
        await this.password.fill(Password);
        await this.submitButton.click();
    }

    async invalidEmail(Email = loginData.invalidEmail.Email, Password = loginData.invalidEmail.Password) {
        await this.email.click();
        await this.email.fill(Email);
        await this.password.click();
        await this.password.fill(Password);
        await this.submitButton.click();
    }
    async invalidPassword(Email = loginData.invalidPassword.Email, Password = loginData.invalidPassword.Password) {
        await this.email.click();
        await this.email.fill(Email);
        await this.password.click();
        await this.password.fill(Password);
        await this.submitButton.click();
    }



}
