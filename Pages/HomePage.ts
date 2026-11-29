import { Page, Locator } from "@playwright/test";
export class HomePage 
{ 
    readonly page : Page;
    readonly mjolnir:Locator;
    
    constructor(page:Page){
        this.page=page;
        this.mjolnir=page.getByAltText("Thor Hammer")
    }
    async urWorthy(){
        await this.mjolnir.click()
    }
}