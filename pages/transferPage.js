class TransferPage{
    constructor(page){
        this.page =page;

        this.transferMenu = page.selector('text=Transfer Funds');
        this.amountInput = page.selector('#amount');
        this.transferButton = page.selector('input[value="Transfer"]');
    }
    // async goto(){
    //     await this.page.goto('/parabank/transfer.htm');
    // }

    async transfer(amount){
        await this.transferMenu.click();
        await this.amountInput.fill(amount);
        await this.transferButton.click();
    }
    
}