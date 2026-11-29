import { Page, Locator } from "@playwright/test";
export class LoginPage 
{ 
    readonly page : Page;
    readonly usernameTextBox: Locator;
    readonly passwordTextBox:Locator;
    readonly LoginButton:Locator;
    readonly homeLink:Locator
    
    constructor(page:Page){
        this.page=page;
        this.usernameTextBox=page.getByPlaceholder("Your email");
        this.passwordTextBox=page.getByPlaceholder("Your password");
        this.LoginButton=page.getByRole("button",{name:"Login"})
        this.homeLink=page.getByRole("link",{name:"Home"})
    }

    async openApp(){
        await this.page.goto("https://practicesoftwaretesting.com/auth/login")
    }

    async login (usrname:string,pswdname:string){
        await this.usernameTextBox.fill(usrname)
        await this.passwordTextBox.fill(pswdname)
        await this.LoginButton.click()
    }
    async home_navigation(){
        await this.homeLink.click()
    }
    
}