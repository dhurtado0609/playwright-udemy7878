import { Locator, Page } from "@playwright/test"

export class AddTransactionPage{

    private readonly addTransactionButton: Locator
    private readonly transactionDate: Locator
    private readonly transactionAmount: Locator
    private readonly transactionDescription: Locator
    private readonly saveTransactionButton: Locator
    private readonly page: Page

    private actualDateRow: Locator
    private actualAmountRow: Locator
    private actaulDescriptionRow: Locator


    constructor(page: Page){

        this.addTransactionButton = page.locator("button:has-text('Añadir transacción')")
        this.transactionDate =page.locator('#date')
        this.transactionAmount =  page.locator('#amount')
        this.transactionDescription = page.locator('#description')
        this.saveTransactionButton = page.locator("button:has-text('Guardar')")
        this.page = page
        // this.actualDateRow = page.locator("//tbody[@id='transactions-list']//tr[1]//td[1]")


    }

    async addTransactionPage(transactionDate: string, transactionAmount: string, transactionDescription: string){
            await this.page.waitForLoadState('load')
            await this.addTransactionButton.click()
            await this.transactionDate.fill(transactionDate)
            await this.transactionAmount.fill(transactionAmount)
            await this.transactionDescription.fill(transactionDescription)
            await this.saveTransactionButton.click()
    }

    async getActualAmount(row: string){

        this.actualAmountRow = this.page.locator(`//tbody[@id='transactions-list']//tr[${row}]//td[2]`)
        return await this.actualAmountRow.textContent()

    }

    async getActualDescription(row: string){

        this.actaulDescriptionRow = this.page.locator(`//tbody[@id='transactions-list']//tr[${row}]//td[3]`)
        return await this.actaulDescriptionRow.textContent()


    }

    async getActualDate(row: string){

        this.actualDateRow = this.page.locator(`//tbody[@id='transactions-list']//tr[${row}]//td[1]`)
        return await this.actualDateRow.textContent()


    }

 
}