class RegisterPage{
    constructor(page){
        this.page = page;
        this.firstNameInput = page.locator('input[name="customer.firstName"]');
        this.lastNameInput = page.locator('input[name="customer.lastName"]');
        this.addressInput = page.locator('input[name="customer.address.street"]');
        this.cityInput = page.locator('input[name="customer.address.city"]');
        this.stateInput = page.locator('input[name="customer.address.state"]');
        this.zipCodeInput = page.locator('input[name="customer.address.zipCode"]');
        this.phoneInput = page.locator('input[name="customer.phoneNumber"]');
        this.ssnInput = page.locator('input[name="customer.ssn"]');
        this.usernameInput = page.locator('input[name="customer.username"]');
        this.passwordInput = page.locator('input[name="customer.password"]');
        this.confirmPasswordInput = page.locator('input[name="repeatedPassword"]');
        this.registerButton = page.locator('input[value="Register"]');
    }

    async goto(){
        await this.page.goto('/register.htm');
    }

    async register(firstName, lastName, address, city, state, zipCode, phone, ssn, username, password){
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.addressInput.fill(address);
        await this.cityInput.fill(city);
        await this.stateInput.fill(state);
        await this.zipCodeInput.fill(zipCode);
        await this.phoneInput.fill(phone);
        await this.ssnInput.fill(ssn);
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(password);
        
        await this.registerButton.click();

    }

}

module.exports = RegisterPage;