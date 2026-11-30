import {expect} from '@playwright/test'
import {test} from '../fixtures/POM_fixtures'

test("Tool_shop_demo_using POM and Fixtures",async({page,loginPage,homePage,addToCart,Payment})=>{
    
    await loginPage.openApp()
    await loginPage.login("customer@practicesoftwaretesting.com","welcome01")
    await loginPage.home_navigation()
    
    await homePage.urWorthy()
    await page.waitForTimeout(2000)
    
    await addToCart.addToCartFunc()
    await page.waitForTimeout(2000)
    await expect(addToCart.hammerImg).toBeVisible()
    await page.screenshot({path:"./screenshot/ToolShop/addToCart.png",fullPage:true})
    await expect(addToCart.hammerImg).toBeVisible()
    await page.waitForTimeout(2000)
    await addToCart.cartClick()
    
    await Payment.chkOut()
    await page.waitForTimeout(2000)
    await Payment.login2("customer@practicesoftwaretesting.com","welcome01")
    await page.waitForTimeout(2000)
    await Payment.chkOut()
    await Payment.details()
    await Payment.chkOut()
    await page.waitForTimeout(2000)
    await Payment.pay_Method()
    await Payment.chkPay()
    await Payment.cnf()
    await page.waitForTimeout(2000)
    await page.screenshot({path:"./screenshot/ToolShop/payment.png",fullPage:true})
    await page.waitForTimeout(2000)
    await page.close()
    console.log("ToolShop Demo automated successfully")
    console.log(":)")

})