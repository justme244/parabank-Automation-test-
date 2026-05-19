class LoginPage{
    constructor(page){
        this.page = page;

        this.usernameInput = page.locator('input[namme="username"]');
        this.passwordInput = page.locator('Input[name="password"]');

        this.loginButton = page.locator('input[value="login"]');
    }

    async goto(){
        await this.page.goto('index/htm');
    }

    async login(username,password){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);

        await this.loginButton.click();
    }
}

module.exports = LoginPage;