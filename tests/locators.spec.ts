import {test, expect, Locator} from '@playwright/test'

test('Locators_demo',async({page})=>{
    const BaseURL='https://demo.nopcommerce.com/'
    await page.goto(BaseURL)
    await page.waitForTimeout(2000)
    const logo:Locator= page.getByAltText("nopCommerce demo store")
    //await expect(logo).toBeVisible()
    const msg:Locator= page.getByText("Welcome to our store")
    //await expect(msg).toHaveText("Welcome to our store")
    
    
})