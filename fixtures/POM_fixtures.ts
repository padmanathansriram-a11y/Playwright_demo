import {test as baseTest, Locator} from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage';
import { HomePage } from '../Pages/HomePage';
import {AddCart} from '../Pages/add_to_cart'
import {paymentPage} from '../Pages/payment'

type pomFixture={
    loginPage:LoginPage;
    homePage:HomePage;
    Payment:paymentPage;
    addToCart:AddCart;
}

export const test=baseTest.extend<pomFixture>({
    loginPage:async({page},use)=>{
        const logPage= new LoginPage(page);
        await use(logPage)
    },
    homePage:async({page},use)=>{
        const homPage= new HomePage(page);
        await use(homPage)
    },
    addToCart:async({page},use)=> {
        const addToCart2= new AddCart(page);
        await use(addToCart2)
    },
    Payment:async({page},use)=>{
        const paymnt= new paymentPage(page);
        await use(paymnt)
    }
})