import { loginData } from '../testData/logInData';


export class LogInPage {
    constructor(page) {
        this.page = page;

        this.loginButton = page.locator("//button[text()='Sign In']");
        this.email = page.locator("//input[@id='email']");
        this.password = page.locator("//input[@id='password']");
        this.submitButton = page.locator("//button[@type='submit']");
        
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







}
