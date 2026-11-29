import {test, expect} from '@playwright/test'

test.describe('Amazon_Automation',()=>{
const BaseURL='https://www.amazon.com'

test("Amazon1", async({page})=>{
const BaseURL='https://www.amazon.com'
await page.goto(BaseURL)
await expect(page).toHaveTitle(/Amazon.com/)

})
})
