import {test as baseTest} from '@playwright/test'
type MyFixture={
    fixture1:string;
    fixture2:string;
}
type MyWorkerFixture={
    workerFixture1:any;
}
export const test=baseTest.extend<MyFixture,MyWorkerFixture>({
    fixture1:async({},use:(value: string)=> Promise<void>)=>{
        const fixture1="I am fixture 1";
        console.log("Before Part of Fixture 1")
        await use(fixture1)
        console.log("After Part of Fixture 1")
    },
    fixture2:async({fixture1},use:(value:string)=>Promise<void>)=>{
        const fixture2="I am fixture 2";
        console.log("Before Part of Fixture 2")
        await use(fixture2)
        console.log("After Part of Fixture 2")
    },
    workerFixture1:[async({},use:(value: string)=> Promise<void>)=>{
        const fixture1="I am worker fixture";
        console.log("Before Part of worker Fixture")
        await use(fixture1)
        console.log("After Part of worker Fixture")
    },{scope:'worker'}]
})
export{expect} from '@playwright/test'