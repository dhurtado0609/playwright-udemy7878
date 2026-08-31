const {chromium} = require("@playwright/test");
const { spawn } = require("child_process");

(async () => {

    const chrome = spawn(
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        [
            "--remote-debugging-port=9222",
            "--user-data-dir=C:\\ChromeDebug"
        ]
        
    )
    await new Promise (r => setTimeout(r, 3_000))

    const browser = await chromium.connectOverCDP("http://localhost:9222")
    const defaultContext = browser.contexts()[0]
    const page =defaultContext.pages()[0]

    await page.goto("https://www.linkedin.com/mynetwork/grow/")
})
()