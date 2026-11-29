import {test, expect} from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage'
import { HomePage } from '../Pages/HomePage'
import {AddCart} from '../Pages/add_to_cart'
import {paymentPage} from '../Pages/payment'

test("Tool_shop_demo",async({page})=>{
    const log_page= new LoginPage(page)
    await log_page.openApp()
    await log_page.login("customer333@practicesoftwaretesting.com","Welcome@565#")
    await log_page.home_navigation()
    const homePage=new HomePage(page)
    await homePage.urWorthy()
    await page.waitForTimeout(2000)
    const cartAdd=new AddCart(page)
    await cartAdd.addToCartFunc()
    await page.waitForTimeout(2000)
    await expect(cartAdd.hammerImg).toBeVisible()
    await page.screenshot({path:"./screenshot/ToolShop/addToCart.png",fullPage:true})
    await expect(cartAdd.hammerImg).toBeVisible()
    await page.waitForTimeout(2000)
    await cartAdd.cartClick()
    const payPage=new paymentPage(page)
    await payPage.chkOut()
    await page.waitForTimeout(2000)
    await payPage.login2('newcustomer@softwaretesting.com','Welcome@ab3#')
    await page.waitForTimeout(2000)
    await payPage.chkOut()
    await payPage.details()
    await payPage.chkOut()
    await page.waitForTimeout(2000)
    await payPage.pay_Method()
    await payPage.chkPay()
    await payPage.cnf()
    await page.waitForTimeout(2000)
    await page.screenshot({path:"./screenshot/ToolShop/payment.png",fullPage:true})
    //await expect(payPage.complCheck).toHaveText("Thanks for your order! Your invoice number is ")
    await page.waitForTimeout(2000)
    await page.close()
    console.log("ToolShop Demo automated successfully")
    console.log(":)")

})