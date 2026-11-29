//import {test, expect} from '@playwright/test'
import {test} from "../fixtures/mycustomFixture"
test.describe("Fixture Practice",async()=>{
    test("Test 1",async({fixture1,workerFixture1})=>{
         console.log(fixture1)
         console.log(workerFixture1)
    })
    test("Test 2",async({fixture2})=>{
        console.log(fixture2)

    })
})