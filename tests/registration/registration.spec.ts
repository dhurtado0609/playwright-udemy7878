import { test, expect } from '@playwright/test'

test('registration', async({ page }, testInfo) => {

await page.goto('http://127.0.0.1:5501/register.html')

const name='luis david'
const lastname= 'mesa'
const age = '10'
const country= 'Colombia'
const email='david@gmail.com'
const sex='M'

await page.waitForLoadState('load')

await page.locator("id=name").fill(name)
await page.locator("id=last-name").fill(lastname)

await page.locator("xpath=//label[contains(.,'Edad')]/following-sibling::input").fill(age)
await page.waitForTimeout(4_00)
await page.locator('#country').selectOption({ label: country })
await page.locator(`input[value='${sex}']`).click()
await page.locator("id=email").fill(email)
await page.locator("id=monday").click()
await page.locator("id=picture").setInputFiles('images/Captura de pantalla 2026-07-30 195234.png')

await testInfo.attach('register1',{

    body: await page.screenshot(), contentType:'image/png'

})
//await page.screenshot({path: 'screenshots/register1.png', fullPage: true})

 const [summarypage]=await Promise.all(
    [
        page.waitForEvent('popup'),
        page.locator("id=save-btn").click()
    ]
)
await summarypage.waitForLoadState()
await expect(summarypage).toHaveTitle('Summary')

const currentName=await summarypage.locator("//strong[contains(.,'Nombre')]/ancestor::p").textContent()
const currentLastName=await summarypage.locator("//strong[contains(.,'Apellido')]/ancestor::p").textContent()
const currentAge=await summarypage.locator("//strong[contains(.,'Edad')]/ancestor::p").textContent()

expect(currentName).toContain(name)
expect(currentLastName).toContain(lastname)
expect(currentAge).toContain(age)

//await summarypage.screenshot({path: 'screenshots/register2.png', fullPage: true})
await testInfo.attach('register2',{

    body: await summarypage.screenshot(), contentType:'image/png'

})


//await page.pause()  


})