import {test, expect} from '@playwright/test';
import {RegisterPage} from '../pages/register';
import {LoginPage} from '../pages/login';
import {UpdateProfilePage} from '../pages/updateProfile';

const TEST_DATA = {
    firstName: 'Test',
    lastName: 'User',
    email: `testuser${Date.now()}@yopmail.com`,
    password: 'Pass@123',
    mobile: '01700000000',
};

test.describe.serial('User Flow - Sequential', () => {
    //T-1: Register 
    test('Task-1: Register', async ({page}) => {
        const registerPage = new RegisterPage(page);
        await registerPage.gotoRegister();
        await registerPage.register(TEST_DATA.firstName, TEST_DATA.lastName, TEST_DATA.email, TEST_DATA.password, TEST_DATA.password);
        
        // Verify registration success
        await expect(page.getByText('Registration successful.')).toBeVisible();
    })

    // Authenticated tests - Login before each
    test.describe('Authenticated Tests', () => {
        test.beforeEach(async ({page}) => {
            const loginPage = new LoginPage(page);
            await loginPage.gotoLogin();
            await loginPage.login(TEST_DATA.email, TEST_DATA.password);
        });

        //T-2: Login (uses registered credentials)
        test('Task-2: Login', async ({page}) => {
            // Verify login success
            await expect(page.locator('div.content p').nth(1)).toHaveText(TEST_DATA.firstName);   
        })

        //T-3: Update profile 
        test('Task-3: Update profile', async ({page}) => {
            // Create updated email
            const updatedEmail = `updated${Date.now()}@yopmail.com`;
            
            // Update profile with new email, mobile, and random gender
            const updateProfilePage = new UpdateProfilePage(page);
            await updateProfilePage.goToEdit();
            const updateResult = await updateProfilePage.updateProfile(updatedEmail, TEST_DATA.mobile);
            
            // Verify all fields updated correctly
            await expect(page.getByRole('textbox', { name: 'Email *' }))
                .toHaveValue(updatedEmail);
            await expect(page.getByRole('textbox', { name: 'Mobile' }))
                .toHaveValue(TEST_DATA.mobile);
            console.log('Updated Profile - Email:', updatedEmail, 'Mobile:', TEST_DATA.mobile, 'Gender:', updateResult.selectedGender);
        })
    })
})