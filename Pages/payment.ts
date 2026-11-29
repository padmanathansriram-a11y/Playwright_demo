import {Page,Locator} from '@playwright/test'

export class paymentPage
{
    private checkOutBtn:Locator;
    readonly email:Locator;
    readonly pswd:Locator;
    readonly logBtn:Locator;
    readonly country:Locator;
    readonly postCode:Locator;
    readonly strno:Locator;
    readonly street:Locator;
    readonly city:Locator;
    readonly state:Locator;
    readonly payMethod:Locator;
    private payBtn:Locator;
    private confBtn:Locator;
    public complCheck:Locator;

    constructor(page:Page){
        this.checkOutBtn=page.getByRole("button",{name:"Proceed to checkout"})
        this.email=page.locator('[data-test="email"]')
        this.pswd=page.locator('[data-test="password"]')
        this.logBtn=page.locator('[data-test="login-submit"]')
        this.country=page.locator("#country")
        this.postCode=page.getByPlaceholder("Your Postcode *")
        this.street=page.getByPlaceholder("Your Street *")
        this.strno=page.getByPlaceholder("e.g. 42 *")
        this.city=page.getByPlaceholder("Your City *")
        this.state=page.getByPlaceholder("State *")
        this.payMethod=page.locator('[data-test="payment-method"]')
        this.payBtn=page.getByRole("button",{name:"Check payment"})
        this.confBtn=page.locator('[data-test="finish"]')
        this.complCheck=page.getByText("Thanks for your order! Your invoice number is ")
    }
    async chkOut(){
        await this.checkOutBtn.click()
    }
    async login2(email:string,pswd:string){
        await this.email.fill(email)
        await this.pswd.fill(pswd)
        await this.logBtn.click()
    }
    async details(){
        await this.country.selectOption("AU")
        await this.postCode.fill('123456')
        await this.street.fill("New Avenue")
        await this.strno.fill("69")
        await this.city.fill("sydney")
        await this.state.fill("Toronto")
    }
    async pay_Method(){
        await this.payMethod.selectOption({ index: 2 })
    }
    async chkPay(){
        await this.payBtn.click()
    }
    async cnf(){
        await this.confBtn.click()
    }

}
