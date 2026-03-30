export class LoginPage {
    constructor(page) {
        this.page = page;
        this.email = page.getByLabel('Email', { exact: true });
        this.password = page.getByLabel('Password', { exact: true });
        this.loginButton = page.getByText('Sign in', { exact: true });
    }

    async gotoLogin() {
        await this.page.goto('https://ratul.staging.dokandev.com/login');
    }

    async login(email, password) {
        // Wait for form to be visible
        await this.email.waitFor({ state: 'visible', timeout: 5000 });
        await this.password.waitFor({ state: 'visible', timeout: 5000 });
        
        // Fill form
        await this.email.fill(email);
        await this.password.fill(password);
        
        // Wait for button to be visible
        await this.loginButton.waitFor({ state: 'visible', timeout: 5000 });
        
        // Click and wait for URL change
        await this.loginButton.click();
        await this.page.waitForURL('**/customers/**', { timeout: 10000 });
    }
}
