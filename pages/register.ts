export class RegisterPage {
    constructor(page) {
        this.page = page;
        this.firstName = page.getByLabel('First Name', { exact: true });
        this.lastName = page.getByLabel('Last Name', { exact: true });
        this.email = page.getByLabel('Email', { exact: true });
        this.password = page.getByLabel('Password', { exact: true });
        this.confirmPassword = page.getByLabel('Confirm Password', { exact: true });
        this.registerButton = page.getByRole('button', { name: 'Create Account' });
    }

    async gotoRegister() {
        await this.page.goto('https://ratul.staging.dokandev.com/register');
    }

    async register(firstName, lastName, email, password, confirmPassword) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.email.fill(email);
        await this.password.fill(password);
        await this.confirmPassword.fill(confirmPassword);
        await this.registerButton.click();
    }
}