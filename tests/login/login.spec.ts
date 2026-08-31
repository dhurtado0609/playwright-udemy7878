import { test, expect } from '@playwright/test'
import { LoginPage } from '../../pageobjects/login/loginpage'
import { AddTransactionPage } from '../../pageobjects/Add-Transactions/AddTransactionPage'
import {faker} from '@faker-js/faker'
import { NavigateTo } from '../../pageobjects/navigate/NavigateTo'

test('login', async ({ page }) => {


  const navigateTo =new NavigateTo(page)
  await navigateTo.loginpage()
  const transactionDate = '2023-12-31'
  const transactionAmount= faker.number.int({min: 500, max:5000}).toString()
  const transactionDescription =faker.food.description()

  const loginPage =new LoginPage(page)
  await loginPage.doLOgin('user', 'pass')

  const addTransactionPage = new AddTransactionPage(page)
  await addTransactionPage.addTransactionPage(transactionDate, transactionAmount, transactionDescription)

  
  expect(await addTransactionPage.getActualDate("1")).toEqual(transactionDate)
  expect(await addTransactionPage.getActualAmount("1")).toEqual(transactionAmount)
  expect(await addTransactionPage.getActualDescription("1")).toEqual(transactionDescription)
  // expect(actualDate).toEqual([transactionDate])
  // expect(actualAmount).toEqual([transactionAmount])
  // expect(actualDescription).toEqual([transactionDescription])




  //await page.pause()
})