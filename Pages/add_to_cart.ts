import {Page,Locator} from '@playwright/test'
export class AddCart
{
    private addToCart:Locator;
    readonly thor_title:Locator;
    readonly hammerImg:Locator;
    readonly cartLogo:Locator;

    constructor(page:Page){
        this.addToCart=page.getByRole("button",{name:"Add To Cart"})
        this.thor_title=page.getByTitle("Thor Hammer")
        this.hammerImg=page.getByAltText("Thor Hammer")
        this.cartLogo=page.locator('[data-test="nav-cart"]')
    }
    async addToCartFunc(){
        await this.addToCart.click()
    }
    async cartClick(){
        await this.cartLogo.click()
    }
}