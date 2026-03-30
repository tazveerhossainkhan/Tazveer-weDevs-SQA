export class UpdateProfilePage {
    constructor(page) {
        this.page = page;
        this.edit = page.getByRole('link', { name: 'Edit' });
        this.email = page.getByRole('textbox', { name: 'Email *' });
        this.updateMobile = page.getByRole('textbox', { name: 'Mobile' });
        this.genderButtons = page.getByRole('button', { name: /Male|Female/ });
        this.saveChangesButton = page.getByRole('button', { name: 'Save Changes' });
    }

    async goToEdit() {
        await this.edit.click();
    }

    async selectRandomGender() {
        const count = await this.genderButtons.count();
        const randomIndex = Math.floor(Math.random() * count);
        const selectedGender = await this.genderButtons.nth(randomIndex).textContent();
        console.log('Selected Gender:', selectedGender.trim());
        await this.genderButtons.nth(randomIndex).click();
        return selectedGender.trim();
    }

    async updateProfile(email, mobile) {
        // Update email
        await this.email.clear();
        await this.email.fill(email);
        
        // Update mobile
        await this.updateMobile.clear();
        await this.updateMobile.fill(mobile);
        
        // Select random gender
        const selectedGender = await this.selectRandomGender();
        
        // Save changes
        await this.saveChangesButton.click();
        
        return { email, mobile, selectedGender };
    }
}
